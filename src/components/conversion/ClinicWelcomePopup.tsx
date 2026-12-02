import { useEffect, useRef, useState } from "react";
import { Check, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { LeadForm } from "./LeadForm";
import { CLINIC, LOCATIONS, MARATHAHALLI, track } from "@/lib/clinic";
import { hasSentEnquiry } from "@/lib/leads";
import { ROUTES } from "@/data/navigation";
import { cn } from "@/lib/utils";

const DISMISSED_KEY = "neo:clinic-popup-dismissed-at";
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const OPEN_DELAY_MS = 5000;

/* Pages where an interruption is wrong: the patient has just enquired, or is
   reading legal text. */
const SKIP_PATHS: readonly string[] = [ROUTES.thankYou, ROUTES.privacy, ROUTES.terms];

function isSkippedPath(pathname: string) {
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return SKIP_PATHS.includes(withSlash);
}

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISSED_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < SNOOZE_MS;
  } catch {
    return false;
  }
}

function recordDismissed() {
  try {
    localStorage.setItem(DISMISSED_KEY, String(Date.now()));
  } catch {
    /* Storage blocked: it may show again next visit. Harmless. */
  }
}

/**
 * Introduces the two clinics to a first-time visitor, with a short callback form.
 *
 * Opens once, a few seconds after landing, and then stays away for 7 days after it
 * is closed — or for good once any form on the site has been sent. The delay and the
 * one-tap close keep it on the right side of Google's intrusive-interstitial
 * guidance on mobile.
 *
 * Rendered outside the router outlet (see __root), so it survives navigation and has
 * to close itself on submit, like the other hosts of LeadForm there.
 */
export function ClinicWelcomePopup({ sourcePage }: { sourcePage: string }) {
  const [open, setOpen] = useState(false);
  const [clinic, setClinic] = useState<string>(MARATHAHALLI.area);
  /* Once per page lifetime, whatever happens afterwards. */
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current || isSkippedPath(sourcePage)) return;
    if (hasSentEnquiry() || recentlyDismissed()) return;

    const timer = window.setTimeout(() => {
      /* Don't stack on a dialog the visitor opened themselves (the booking sheet,
         the mobile menu). Not recorded as a dismissal, so it can show next visit. */
      if (document.querySelector('[role="dialog"]')) return;
      if (hasSentEnquiry()) return;
      shown.current = true;
      setOpen(true);
      track("clinic_popup_shown", { source_page: sourcePage });
    }, OPEN_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [sourcePage]);

  function close(reason: "dismissed" | "submitted") {
    setOpen(false);
    if (reason === "dismissed") {
      recordDismissed();
      track("clinic_popup_dismissed", { source_page: sourcePage });
    }
  }

  function pickClinic(area: string) {
    setClinic(area);
    track("clinic_popup_card_select", { clinic: area });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) close("dismissed");
      }}
    >
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-xl bg-pink-50 p-5 sm:max-w-2xl sm:p-7">
        <div className="pe-6">
          <p className="text-[0.8125rem] font-semibold tracking-[0.08em] text-pink-600 uppercase">
            {CLINIC.name}
          </p>
          <DialogTitle className="mt-1 text-[1.5rem] leading-tight font-semibold text-plum-900 sm:text-[1.75rem]">
            Two clinics in East Bengaluru
          </DialogTitle>
          <DialogDescription className="mt-1.5 text-[0.9375rem] text-ink-muted">
            Led by {CLINIC.doctor}. Visit whichever is closer, and leave your number for a callback.
          </DialogDescription>
        </div>

        <div role="radiogroup" aria-label="Preferred clinic" className="grid gap-3 sm:grid-cols-2">
          {LOCATIONS.map((location) => {
            const selected = clinic === location.area;
            return (
              <div
                key={location.id}
                className={cn(
                  "relative rounded-xl border-2 bg-white p-4 transition-colors",
                  selected ? "border-pink-600" : "border-line hover:border-pink-300",
                )}
              >
                {/* The whole card selects; the links inside sit above this button. */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => pickClinic(location.area)}
                  className="absolute inset-0 z-0 cursor-pointer rounded-[10px] focus-visible:ring-2 focus-visible:ring-pink-700/40 focus-visible:outline-none"
                >
                  <span className="sr-only">Choose the {location.area} clinic</span>
                </button>

                <div className="pointer-events-none relative z-10">
                  <p className="flex items-center justify-between gap-2 font-semibold text-plum-900">
                    {location.area} Clinic
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-5 items-center justify-center rounded-full border-2",
                        selected ? "border-pink-600 bg-pink-600 text-paper" : "border-line",
                      )}
                    >
                      {selected && <Check className="size-3" />}
                    </span>
                  </p>
                  <p className="mt-2 flex gap-2 text-[0.8125rem] text-ink-muted">
                    <MapPin aria-hidden className="mt-0.5 size-3.5 shrink-0 text-pink-600" />
                    {location.addressStreet}, {location.locality}
                  </p>
                  <p className="mt-1 flex gap-2 text-[0.8125rem] text-ink-muted">
                    <Clock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-pink-600" />
                    {location.hours}
                  </p>
                </div>

                <div className="relative z-10 mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] font-medium">
                  <a
                    href={location.directionsUrl}
                    target="_blank"
                    rel="noopener"
                    onClick={() =>
                      track("clinic_directions_open", { clinic: location.id, source: "popup" })
                    }
                    className="inline-flex items-center gap-1 text-pink-700 hover:underline"
                  >
                    <Navigation aria-hidden className="size-3.5" />
                    Directions
                  </a>
                  <a
                    href={CLINIC.phoneHref}
                    className="inline-flex items-center gap-1 text-pink-700 hover:underline"
                  >
                    <Phone aria-hidden className="size-3.5" />
                    Call
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-line bg-white p-5">
          <p className="mb-3 font-medium text-plum-900">Request a callback</p>
          <LeadForm
            variant="popup"
            sourcePage={sourcePage}
            collapseExtras
            clinic={clinic}
            onClinicChange={setClinic}
            onSubmitted={() => close("submitted")}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
