export interface MailFallbackPayload {
  subject: string;
  body: string;
  fields: Record<string, string>;
}

export interface StaticFormOptions {
  formId: string;
  statusBoxId: string;
  endpoint: string;
  accessKey: string;
  supportEmail: string;
  validateAndBuild: () =>
    | { ok: true; payload: MailFallbackPayload }
    | { ok: false; message: string; focusElement?: HTMLElement | null };
  successTitle: string;
  successDetail: string;
  fallbackTitle?: string;
}

function renderStatusBox(
  box: HTMLElement,
  tone: "neutral" | "success" | "critical",
  badgeText: string,
  title: string,
  detail: string,
  extraLinks?: { mailtoHref?: string; supportEmail?: string }
) {
  box.textContent = "";

  const badge = document.createElement("span");
  badge.className =
    tone === "success"
      ? "badge badge-success"
      : tone === "critical"
        ? "badge badge-critical"
        : "badge badge-neutral";
  badge.textContent = badgeText;
  badge.style.alignSelf = "flex-start";
  badge.style.marginBottom = "8px";

  const heading = document.createElement("p");
  heading.textContent = title;
  heading.style.margin = "0 0 4px 0";
  heading.style.fontWeight = "700";
  heading.style.color = "var(--text-primary)";

  const body = document.createElement("p");
  body.textContent = detail;
  body.style.margin = "0";
  body.style.fontSize = "0.9375rem";
  body.style.color = "var(--text-secondary)";

  if (tone === "success") {
    box.style.background = "var(--status-success-bg)";
    box.style.borderColor = "var(--brand-tint-strong)";
  } else if (tone === "critical") {
    box.style.background = "var(--status-critical-bg)";
    box.style.borderColor = "#f5c2c2";
  } else {
    box.style.background = "var(--bg-subtle)";
    box.style.borderColor = "var(--border-subtle)";
  }

  box.append(badge, heading, body);

  if (extraLinks?.mailtoHref && extraLinks?.supportEmail) {
    const fallbackRow = document.createElement("p");
    fallbackRow.style.margin = "10px 0 0 0";
    fallbackRow.style.fontSize = "0.9rem";

    const link = document.createElement("a");
    link.href = extraLinks.mailtoHref;
    link.textContent = `Open email draft to ${extraLinks.supportEmail}`;
    link.style.fontWeight = "600";

    fallbackRow.append(link);
    box.append(fallbackRow);
  }
}

export function attachStaticFormHandler(options: StaticFormOptions): void {
  const form = document.getElementById(options.formId) as HTMLFormElement | null;
  const statusBox = document.getElementById(options.statusBoxId);
  if (!form || !statusBox) return;

  const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;
  const defaultBtnLabel = submitBtn?.textContent ?? "Submit";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    for (const field of form.querySelectorAll("[aria-invalid='true']")) {
      field.setAttribute("aria-invalid", "false");
    }

    // Quietly ignore bot submissions caught by the hidden _gotcha honeypot input
    const honeypot = form.querySelector('input[name="_gotcha"]') as HTMLInputElement | null;
    if (honeypot && honeypot.value.trim() !== "") {
      form.reset();
      renderStatusBox(
        statusBox,
        "success",
        "Submitted",
        options.successTitle,
        options.successDetail
      );
      return;
    }

    const result = options.validateAndBuild();
    if (!result.ok) {
      if (result.focusElement) {
        result.focusElement.setAttribute("aria-invalid", "true");
        result.focusElement.focus();
      }
      renderStatusBox(
        statusBox,
        "critical",
        "Check input",
        "Please check the highlighted field",
        result.message
      );
      return;
    }

    const endpoint = options.endpoint.trim();
    const accessKey = options.accessKey.trim();
    const mailtoHref = `mailto:${options.supportEmail}?subject=${encodeURIComponent(
      result.payload.subject
    )}&body=${encodeURIComponent(result.payload.body)}`;

    if (endpoint.startsWith("https://") && accessKey) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }
      renderStatusBox(
        statusBox,
        "neutral",
        "Sending",
        "Submitting to Greenlit...",
        "Please wait a moment while we record your submission."
      );

      try {
        const payload = new FormData();
        payload.append("access_key", accessKey);
        payload.append("subject", result.payload.subject);
        payload.append("_gotcha", "");
        for (const [k, v] of Object.entries(result.payload.fields)) {
          payload.append(k, v);
        }

        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: payload,
        });

        const data = (await res.json().catch(() => null)) as
          | { success?: boolean; message?: string; error?: string }
          | null;

        if (!res.ok || data?.success === false) {
          throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
        }

        form.reset();
        renderStatusBox(
          statusBox,
          "success",
          "Submitted",
          options.successTitle,
          data?.message || options.successDetail
        );
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : "Could not submit form.";
        renderStatusBox(
          statusBox,
          "critical",
          "Submission failed",
          "Could not submit right now",
          `${errMsg} You can email us directly at ${options.supportEmail} using the link below.`,
          { mailtoHref, supportEmail: options.supportEmail }
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnLabel;
        }
      }
      return;
    }

    // Fallback when no access key is configured yet in .env
    renderStatusBox(
      statusBox,
      "success",
      "Email draft ready",
      options.fallbackTitle ?? "Confirm in your email app",
      `Opening your email app addressed to ${options.supportEmail}. If your browser did not open a mail client automatically, use the link below.`,
      { mailtoHref, supportEmail: options.supportEmail }
    );
    window.location.href = mailtoHref;
  });
}
