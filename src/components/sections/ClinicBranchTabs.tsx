import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CLINIC, LOCATIONS, track, type ClinicLocation } from "@/lib/clinic";
import { cn } from "@/lib/utils";

type ClinicId = ClinicLocation["id"];

/**
 * One tab per clinic: phone, address, hours and a live map for the selected branch.
 *
 * Controlled, so the host can keep it in step with the form beside it — picking a
 * tab preselects that clinic in the form, and picking a clinic in the form flips
 * the tab. Maps over LOCATIONS, so a third clinic needs no change here.
 */
export function ClinicBranchTabs({
  value,
  onValueChange,
  className,
}: {
  value: ClinicId;
  onValueChange: (id: ClinicId) => void;
  className?: string;
}) {
  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        const id = next as ClinicId;
        onValueChange(id);
        track("clinic_tab_select", { clinic: id });
      }}
      className={className}
    >
      <TabsList
        aria-label="Choose a clinic"
        className="grid h-auto w-full grid-cols-2 gap-1 rounded-full border border-line bg-white p-1.5 shadow-rail"
      >
        {LOCATIONS.map((location) => (
          <TabsTrigger
            key={location.id}
            value={location.id}
            className={cn(
              "min-h-11 rounded-full px-3 text-[0.9375rem] font-semibold whitespace-normal text-pink-700 transition-colors",
              "hover:bg-pink-50 data-[state=active]:bg-plum-900 data-[state=active]:text-paper data-[state=active]:shadow-none",
              "focus-visible:ring-pink-700/40",
            )}
          >
            {location.area}
            {/* Dropped on phones, where "Marathahalli Clinic" wraps inside the pill */}
            <span className="hidden sm:inline">&nbsp;Clinic</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {LOCATIONS.map((location) => (
        <TabsContent key={location.id} value={location.id} className="mt-6">
          {/* Details on top, map full width beneath. Side by side, the address column
              was too narrow and the address wrapped to seven lines. */}
          <div className="grid gap-6">
            <ul className="grid gap-5 sm:grid-cols-2">
              <DetailRow icon={Phone} label="Call Now">
                <a href={CLINIC.phoneHref} className="hover:text-pink-700">
                  {CLINIC.phoneDisplay}
                </a>
              </DetailRow>
              <DetailRow icon={Clock} label="Clinic Hours">
                {location.hours}
              </DetailRow>
              <DetailRow icon={MapPin} label="Address" className="sm:col-span-2">
                {location.addressLine}
              </DetailRow>
            </ul>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-rail">
              {/* key: a fresh iframe per clinic, rather than the browser keeping the
                  previous clinic's map while the new one loads. */}
              <iframe
                key={location.id}
                src={location.mapEmbed}
                title={`Map of ${CLINIC.name}, ${location.area}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-[4/3] w-full border-0 sm:aspect-[16/9]"
              />
              <div className="pointer-events-none absolute inset-x-2 top-2 flex flex-wrap gap-2">
                <MapChip
                  href={location.businessProfile}
                  onClick={() => track("clinic_map_open", { clinic: location.id })}
                >
                  Open in Maps
                  <ExternalLink aria-hidden className="size-3.5" />
                </MapChip>
                <MapChip
                  href={location.directionsUrl}
                  onClick={() => track("clinic_directions_open", { clinic: location.id })}
                >
                  Directions
                  <Navigation aria-hidden className="size-3.5" />
                </MapChip>
              </div>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

function DetailRow({
  icon: Icon,
  label,
  children,
  className,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <li className={cn("flex items-start gap-4", className)}>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-pink-600 shadow-rail">
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 pt-0.5">
        <span className="block text-[0.8125rem] text-ink-muted">{label}</span>
        <span className="block font-medium break-words text-plum-900">{children}</span>
      </span>
    </li>
  );
}

function MapChip({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-[0.8125rem] font-medium text-pink-700 shadow-rail hover:underline"
    >
      {children}
    </a>
  );
}
