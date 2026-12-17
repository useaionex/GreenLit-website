# Deploying `getgreenlit.shop` to AWS S3 + CloudFront (and Static Fallback)

This guide deploys only the public marketing site (`/website`) without modifying `app.getgreenlit.shop` (your Shopify embedded app) or your email DNS records.

---

## Before You Start: Set AWS Billing Alerts
Protect your AWS credits before creating resources:
1. Sign in to the AWS Console with a least-privilege IAM user (avoid day-to-day root usage and enable MFA on root).
2. Open **Billing and Cost Management -> Budgets -> Create budget**.
3. Choose **Zero spend** or a small **Monthly cost budget** (for example `$5.00/month`) and set email alerts at **50%**, **80%**, and **100%**.
4. Open **Billing and Cost Management -> Credits** to verify your credit balance and expiry date (S3, CloudFront data transfer, and Route 53 hosted zones are standard eligible services).

---

## Step 1: Build and Verify Locally
From the `website/` folder:
```bash
npm install
npm run build
npm run check:links
```
Ensure `dist/` exists with `0` build/link errors.

---

## Step 2: Create a Private Amazon S3 Bucket
1. Open **Amazon S3 -> Create bucket**.
2. Name the bucket clearly (for example `greenlit-marketing-site-prod`) in your chosen region (for example `us-east-1`).
3. Keep **Block all public access = ON** (CloudFront will read from S3 securely using Origin Access Control).
4. Keep static website hosting on S3 **disabled**—using a CloudFront Function for directory index routing keeps the bucket completely private.

Upload your built files (`dist/`) using cache headers optimized for speed:
```bash
# 1. Sync hashed JS/CSS and images with long cache lifetime (1 year)
aws s3 sync dist/images s3://greenlit-marketing-site-prod/images \
  --cache-control "public, max-age=31536000, immutable"

aws s3 sync dist/_astro s3://greenlit-marketing-site-prod/_astro \
  --cache-control "public, max-age=31536000, immutable"

# 2. Sync HTML, sitemap, and robots.txt with short revalidation cache
aws s3 sync dist s3://greenlit-marketing-site-prod \
  --exclude "images/*" \
  --exclude "_astro/*" \
  --cache-control "public, max-age=300, must-revalidate" \
  --delete
```

---

## Step 3: Request a TLS Certificate (Region: `us-east-1`)
CloudFront requires ACM SSL certificates in **US East (N. Virginia) `us-east-1`**:
1. Open **AWS Certificate Manager (ACM)** and confirm the top-right region is **`us-east-1`**.
2. Click **Request -> Request a public certificate**.
3. Add two domain names:
   - `getgreenlit.shop`
   - `www.getgreenlit.shop`
   *(Keep `app.getgreenlit.shop` separate under your app's own load balancer/host certificate.)*
4. Select **DNS validation**, create the CNAME validation records in your DNS provider, and wait until the certificate status reads **Issued**.

---

## Step 4: Create the CloudFront Distribution
1. Open **CloudFront -> Create distribution**.
2. **Origin domain:** Select your `greenlit-marketing-site-prod` S3 bucket.
3. **Origin access:** Choose **Origin access control settings (recommended)**, create an OAC, and click **Copy policy** after creation so you apply S3 `GetObject` access cleanly for this distribution.
4. **Viewer protocol policy:** Set **Redirect HTTP to HTTPS**.
5. **Alternate domain names (CNAMEs):** Add `getgreenlit.shop` and `www.getgreenlit.shop`.
6. **Custom SSL certificate:** Select your `us-east-1` ACM certificate from Step 3.
7. **Default root object:** Set `index.html`.
8. **Error pages:** Open the distribution's **Error pages** tab and create custom error responses so missing S3 keys serve your styled static 404 page:
   - HTTP error code `403` and `404` -> Customize error response **Yes** -> Response page path `/404.html` -> HTTP response code `404`.

---

## Step 5: Add `www` -> Apex Redirect & Clean URL Rewrite (CloudFront Function)
Because Astro builds static pages at `/features/index.html`, `/guides/slug/index.html`, etc., attach a lightweight **CloudFront Function** on the **Viewer Request** event (`Functions -> Create function`, JavaScript runtime `cloudfront-js-2.0`):

```javascript
function handler(event) {
  var request = event.request;
  var headers = request.headers;
  var host = headers.host ? headers.host.value.toLowerCase() : "";
  var uri = request.uri;

  // Redirect www.getgreenlit.shop -> https://getgreenlit.shop (301)
  if (host === "www.getgreenlit.shop") {
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: { value: "https://getgreenlit.shop" + uri }
      }
    };
  }

  // Enforce trailing slash on folder URLs and resolve /index.html in private S3
  if (uri.endsWith("/")) {
    request.uri += "index.html";
  } else if (!uri.includes(".")) {
    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: { value: "https://getgreenlit.shop" + uri + "/" }
      }
    };
  }

  return request;
}
```
Publish the function and associate it with your distribution's **Default (*) behavior -> Viewer request**.

---

## Step 6: Add Security Headers (CloudFront Response Headers Policy)
Under **CloudFront -> Policies -> Response headers -> Create policy**, add:
- `Strict-Transport-Security`: `max-age=31536000; includeSubDomains`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `X-Frame-Options`: `DENY`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy`:
  `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self' https://api.w3forms.com; object-src 'none'; base-uri 'self'; form-action 'self' https://api.w3forms.com mailto:; frame-ancestors 'none';`

Attach this policy to your distribution's Default cache behavior.

---

## Step 7: Point DNS Without Touching App or Email
In your DNS provider (or **Amazon Route 53**):
- **Add/update `@` (`getgreenlit.shop`):** Alias / ANAME / ALIAS record -> your CloudFront distribution domain (`d111111abcdef8.cloudfront.net`).
- **Add/update `www` (`www.getgreenlit.shop`):** CNAME (or Route 53 Alias) -> your CloudFront distribution domain.
- **Leave UNCHANGED:**
  - `app` (`app.getgreenlit.shop`) pointing to your Shopify app host/ALB
  - `MX`, `SPF`, `DKIM`, `DMARC` TXT records for your domain email

---

## Step 8: Updating the Site Later
Whenever you edit copy, pricing (`src/data/pricing.ts`), or toggle CTA mode (`src/data/site.ts`):
```bash
npm run build && npm run check:links
aws s3 sync dist/images s3://greenlit-marketing-site-prod/images --cache-control "public, max-age=31536000, immutable"
aws s3 sync dist/_astro s3://greenlit-marketing-site-prod/_astro --cache-control "public, max-age=31536000, immutable"
aws s3 sync dist s3://greenlit-marketing-site-prod --exclude "images/*" --exclude "_astro/*" --cache-control "public, max-age=300, must-revalidate" --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

---

## Fallback Option: Free Static Hosting (Cloudflare Pages)
If you prefer zero AWS configuration during early rollout:
1. Push the `website/` git repository to GitHub/GitLab.
2. In **Cloudflare Pages -> Create project**, select the repository:
   - **Build command:** `npm run build && npm run check:links`
   - **Build output directory:** `dist`
3. Attach custom domains `getgreenlit.shop` and `www.getgreenlit.shop`, enable **Always Use HTTPS**, and add a **Bulk Redirect / Page Rule** forwarding `www.getgreenlit.shop/*` -> `https://getgreenlit.shop/$1` (301). Add security headers via a `public/_headers` file if deployed on Cloudflare Pages.

---

## Step 9: Verify in Google Search Console & Bing Webmaster Tools
1. **Google Search Console (`search.google.com/search-console`):**
   - Click **Add property -> Domain**, enter `getgreenlit.shop`.
   - Copy the TXT verification record into your DNS zone (without altering existing SPF/DKIM TXT records) and click **Verify**.
   - Open **Indexing -> Sitemaps**, enter `https://getgreenlit.shop/sitemap.xml`, and click **Submit**.
   - Use **URL Inspection** on `https://getgreenlit.shop/`, `https://getgreenlit.shop/tools/gtin-checker/`, and your guide URLs to verify rendered HTML and trigger indexing.
2. **Bing Webmaster Tools (`bing.com/webmasters`):**
   - Sign in and import directly from verified Google Search Console, or verify via DNS CNAME/TXT.
   - Under **Sitemaps**, submit `https://getgreenlit.shop/sitemap.xml`.
   - Check **URL Inspection** and **Site Explorer** after a few days to confirm indexed pages and zero 4xx crawl errors.
