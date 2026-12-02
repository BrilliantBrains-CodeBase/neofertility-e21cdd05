/**
 * Google Apps Script form capture.
 *
 * One deployed Web App receives every form on the site (see
 * `scripts/apps-script/Code.gs`). This module is the only thing that talks to
 * it, so the envelope shape, the spam signals and the CORS constraint live in
 * one place rather than being re-derived in each form.
 */

/* Hardcoded rather than read from import.meta.env, by request. Both values are
   visible to anyone who opens the site's JS bundle either way — the token only
   keeps casual junk out of the sheet, and the sheet id itself never leaves the
   Apps Script project. TOKEN must stay identical to CONFIG.SHARED_SECRET in
   scripts/apps-script/Code.gs; change one and every submit is rejected.

   ENDPOINT is the Web App deployment URL (/macros/s/<deploymentId>/exec), not
   the library URL (/macros/library/d/<scriptId>/<version>) — only the former
   accepts a POST. Redeploying an existing deployment as a new *version* keeps
   this URL; creating a *new* deployment mints a different one and strands the
   site on the old code. */
const ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzQve077dA9xzCIk6iPJjCrjYsD35orgDCKJDfcq4n1TxmquM0S41_2vJ3foDMj8_Ghsw/exec";
const TOKEN = "3487ff3d20b2760aaba9a19fb6d5000a";

/* CRM mirror: every submission is also posted here. Fire-and-forget — the Sheet
   stays the source of truth for the patient-facing success/failure message, so
   a CRM outage never blocks an enquiry. The key is visible in the JS bundle,
   like TOKEN above; rotate it if junk starts arriving. */
const CRM_ENDPOINT =
  "https://chatbot.neofollicletransplant.com/v1/integrations/forms/5c3bb713-b632-4ffb-85a6-e0c9cf4c0ff6?key=mbLWfdTSqx5Zd36HnFT0BowT5tFuRPPbx7NT7zdZlvM";

/** Tabs in the clinic's spreadsheet. Must match the `FORMS` registry in Code.gs. */
export type LeadFormName = "lead" | "assessment" | "ovulation";

export type LeadEnvelope = {
  form: LeadFormName;
  /** The route the form was filled on, e.g. "contact", "home_band". */
  sourcePage: string;
  /** Which form instance, e.g. "rail", "sheet", "map_form". */
  sourceVariant?: string;
  /** Milliseconds between the form rendering and the submit. */
  fillMs?: number;
  /** Contents of the hidden field. Non-empty means a bot filled it. */
  honeypot?: string;
  data: Record<string, unknown>;
};

export function isLeadEndpointConfigured() {
  return Boolean(ENDPOINT);
}

/**
 * UTM parameters, page and referrer, read at submit time.
 *
 * Read from the live URL rather than captured on mount, because a patient can
 * arrive on a campaign link and navigate before submitting — TanStack Router
 * keeps the tab, so `window.location` is current and the original entry
 * parameters are gone by then. Attribution beyond the current URL needs a
 * first-touch cookie, which is GTM's job, not this module's.
 */
function context() {
  if (typeof window === "undefined") {
    return { utmSource: null, utmMedium: null, utmCampaign: null, pageUrl: "", referrer: "" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source"),
    utmMedium: params.get("utm_medium"),
    utmCampaign: params.get("utm_campaign"),
    pageUrl: window.location.href,
    referrer: document.referrer,
  };
}

/**
 * Posts one submission to the Web App.
 *
 * Resolves `false` instead of throwing, so the caller decides what to show the
 * patient. The sheet is the only place enquiries are stored, so the lead forms
 * show their failure message when this returns `false`.
 *
 * The `text/plain` content type is load-bearing. Apps Script serves no response
 * to a CORS preflight, so anything that triggers one — including
 * `application/json` — fails in the browser while working fine in curl.
 */
export async function submitToSheet(envelope: LeadEnvelope): Promise<boolean> {
  if (!ENDPOINT) return false;

  const { utmSource, utmMedium, utmCampaign, pageUrl, referrer } = context();

  const payload = {
    form: envelope.form,
    sourcePage: envelope.sourcePage,
    sourceVariant: envelope.sourceVariant ?? "",
    pageUrl,
    referrer,
    honeypot: envelope.honeypot ?? "",
    fillMs: envelope.fillMs,
    data: { ...envelope.data, utmSource, utmMedium, utmCampaign },
  };

  /* Mirror to the CRM. Skipped for honeypot hits so bots stay out of it. Its
     failure is swallowed on purpose. */
  if (CRM_ENDPOINT && !envelope.honeypot) {
    try {
      void fetch(CRM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        keepalive: true,
        body: JSON.stringify(payload),
      }).catch(() => {});
    } catch {
      /* fetch threw synchronously — ignore, the Sheet post still goes ahead. */
    }
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      /* Lets the request finish if the patient navigates away or closes the tab
         the moment they hit submit. */
      keepalive: true,
      body: JSON.stringify({ token: TOKEN, ...payload }),
    });
    if (!response.ok) return false;
    /* The script answers `{ ok: false }` with a 200 for a rejected token or an
       unknown form — a transport-level check alone would call those a success. */
    const body = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    return body?.ok !== false;
  } catch {
    return false;
  }
}

/* ── Submission receipt ──────────────────────────────────────────────
 * Bridges a successful submit to the thank-you page it redirects to.
 *
 * The alternative — letting GTM fire the conversion on any pageview of
 * /thank-you/ — counts a refresh, a back-button, and a bookmarked visit as new
 * enquiries. Reporting inflated by however often patients reload a page they
 * were just sent to is worse than no reporting, because it looks credible.
 *
 * sessionStorage rather than a search param: the alternative is putting the
 * treatment the patient asked about into a URL, which then leaks in the Referer
 * header of every outbound link on the page — WhatsApp, Google Maps, the
 * booking calendar. Fertility treatment is not a query string.
 * ─────────────────────────────────────────────────────────────────── */

const RECEIPT_KEY = "neo:enquiry-receipt";

export type EnquiryReceipt = {
  form: LeadFormName;
  sourcePage: string;
  sourceVariant: string;
  topic?: string;
};

export function markEnquiryComplete(receipt: EnquiryReceipt) {
  try {
    sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt));
  } catch {
    /* Private mode, or storage disabled. The redirect still happens and the
       patient still sees the confirmation — only the conversion event is lost,
       which is the right thing to drop. */
  }
}

/** Reads and clears in one go, so the conversion cannot fire twice. */
export function consumeEnquiryReceipt(): EnquiryReceipt | null {
  try {
    const raw = sessionStorage.getItem(RECEIPT_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(RECEIPT_KEY);
    return JSON.parse(raw) as EnquiryReceipt;
  } catch {
    return null;
  }
}

/* ── Enquiry memory for the entry popup ──────────────────────────────
 * localStorage, not sessionStorage: the popup's job is to introduce the two
 * clinics to someone who has not got in touch yet, so once any form on the
 * site has gone through it stops appearing for good on this browser. Holds
 * a flag only — never what the patient asked about.
 * ─────────────────────────────────────────────────────────────────── */

const ENQUIRY_SENT_KEY = "neo:enquiry-sent";

export function markEnquirySent() {
  try {
    localStorage.setItem(ENQUIRY_SENT_KEY, "1");
  } catch {
    /* Storage blocked: the popup may show again on a later visit. Harmless. */
  }
}

export function hasSentEnquiry(): boolean {
  try {
    return localStorage.getItem(ENQUIRY_SENT_KEY) === "1";
  } catch {
    return false;
  }
}
