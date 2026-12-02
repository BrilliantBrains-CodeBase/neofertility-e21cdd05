import { useId, useState } from "react";
import { CalendarDays } from "lucide-react";
import { LeadForm } from "@/components/conversion/LeadForm";
import { ClinicBranchTabs } from "@/components/sections/ClinicBranchTabs";
import { Reveal } from "@/components/motion/Reveal";
import { LOCATIONS, MARATHAHALLI, type ClinicLocation } from "@/lib/clinic";

type ClinicId = ClinicLocation["id"];

/**
 * The home page's booking band: the two clinics as tabs (details plus a live map)
 * beside the appointment form.
 *
 * The form is the shared LeadForm. This section used to carry its own copy, and the
 * two had already drifted (different phone validation). `variant="map_form"` keeps
 * the source label the sheet and analytics have always recorded for this band.
 *
 * Tabs and the form's "Preferred Clinic" field are kept in step both ways. "Either
 * clinic" in the form leaves the tab where it is, since there is no map for "either".
 */
export function AppointmentMapForm({ sourcePage }: { sourcePage: string }) {
  const ids = useId();
  const [tab, setTab] = useState<ClinicId>(MARATHAHALLI.id);
  const [clinic, setClinic] = useState<string>(MARATHAHALLI.area);

  function selectTab(id: ClinicId) {
    setTab(id);
    const location = LOCATIONS.find((l) => l.id === id);
    if (location) setClinic(location.area);
  }

  function selectClinic(value: string) {
    setClinic(value);
    const location = LOCATIONS.find((l) => l.area === value);
    if (location) setTab(location.id);
  }

  return (
    <section aria-labelledby={`${ids}-heading`} className="relative bg-pink-25 section-y">
      <div className="container-page">
        <Reveal className="mx-auto mb-10 max-w-[60ch] text-center lg:mb-12">
          <p className="flex items-center justify-center gap-2 text-[1.125rem] font-semibold tracking-[0.08em] text-pink-600 uppercase">
            <CalendarDays aria-hidden className="size-5" />
            Book a consultation
          </p>
          <h2 id={`${ids}-heading`} className="mt-3">
            Make An <span className="text-pink-600">Appointment</span>
          </h2>
          <p className="mt-4 text-ink-muted">
            Two clinics in East Bengaluru, Marathahalli and Whitefield. Choose the one nearer you
            and we&rsquo;ll call to confirm your visit.
          </p>
        </Reveal>

        {/* Form first on mobile: the lead matters more than the map. From lg the
            clinics take the leading column, as in the reference layout. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <div className="order-2 lg:order-1">
            <ClinicBranchTabs value={tab} onValueChange={selectTab} />
          </div>

          <div className="order-1 rounded-2xl border border-line bg-white p-6 shadow-rail sm:p-8 lg:order-2 lg:self-start">
            <LeadForm
              variant="map_form"
              sourcePage={sourcePage}
              clinic={clinic}
              onClinicChange={selectClinic}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
