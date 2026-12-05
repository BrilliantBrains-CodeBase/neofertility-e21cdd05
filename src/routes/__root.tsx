import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/conversion/MobileActionBar";
import { WhatsAppFloat } from "@/components/conversion/WhatsAppFloat";
import { SocialRail } from "@/components/conversion/SocialRail";
import { BookNowTab } from "@/components/conversion/BookNowTab";
import { ClinicWelcomePopup } from "@/components/conversion/ClinicWelcomePopup";
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/clinic";
import { branchClinicSchemas, clinicSchema, jsonLd } from "@/lib/seo";

const GTM_ID = "GTM-MNGVGZMS";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-6xl">404</h1>
        <h2 className="mt-4">Page not found</h2>
        <p className="mt-2 text-ink-muted">
          This page has moved or never existed. Start again from the home page, or call the clinic
          and we will point you to the right place.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-pink-600 px-5 py-2.5 text-[0.9375rem] font-medium text-paper hover:bg-pink-700"
          >
            Go to home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl">This page didn't load</h1>
        <p className="mt-2 text-ink-muted">
          Something went wrong on our end. Try again, or call us and we will help directly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-pink-600 px-5 py-2.5 text-[0.9375rem] font-medium text-paper hover:bg-pink-700"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-pink-600 px-5 py-2.5 text-[0.9375rem] font-medium text-pink-700"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Neo Fertility Clinic | IVF and Fertility Care in Marathahalli" },
      {
        name: "description",
        content:
          "Fertility and gynecology care led by Dr. Payal Mahapatra in Marathahalli, Bengaluru. IVF, IUI, ICSI, PCOS and pregnancy care.",
      },
      { name: "author", content: "Neo Fertility Clinic" },
      { property: "og:site_name", content: "Neo Fertility Clinic" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      /* Fonts are self-hosted via Fontsource and imported in styles.css — no font CDN. */
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      /* Warm the chatbot origin while the HTML is still downloading. Two entries because the
         <script> uses a credentialed connection while the widget's fetch() calls (config and
         show) use an anonymous CORS one, and browsers keep those in separate pools. */
      { rel: "preconnect", href: "https://chatbot.neofollicletransplant.com" },
      {
        rel: "preconnect",
        href: "https://chatbot.neofollicletransplant.com",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      /* The clinic block, on every page rather than just the home page.
         The old WordPress site emitted it site-wide and the replacement emitted it on one
         route, which quietly dropped the local-business signal from 44 pages. Its stable
         @id means search engines fold this into the same entity wherever it appears, so
         emitting it once here is equivalent to repeating it per route — and routes that
         reference the clinic by @id now resolve against a node that is actually present. */
      jsonLd(clinicSchema),
      ...branchClinicSchemas.map((schema) => jsonLd(schema)),
      {
        /* Google Tag Manager, deferred off the critical path.

           dataLayer is seeded immediately (with the real gtm.start timestamp), so every
           track() call and pageview pushed before the container arrives is queued and
           replayed by GTM — nothing is lost. What moves is only the download and
           execution of gtm.js and the tags it fires (GA4, Meta Pixel), ~470 KB of
           third-party JS that previously competed with hydration and was the single
           largest cause of main-thread blocking (Core Web Vitals INP/TBT).

           It loads on the first deliberate interaction (scroll, tap, click, key) or,
           failing that, ~5 s after the page has finished loading — whichever is first.
           Almost every real visitor scrolls or taps well before that, so tracking is
           effectively unchanged; a visitor who leaves within 5 s without touching the
           page is the only one no longer recorded. mousemove is deliberately not a trigger: Chrome dispatches one on its
           own when layout shifts under a resting cursor, which would load GTM mid-
           hydration and defeat the point. The <noscript> half lives at the top of <body>
           in RootShell. */
        children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var done=0,ev=['scroll','pointerdown','keydown','touchstart'];
function load(){if(done)return;done=1;ev.forEach(function(e){w.removeEventListener(e,load,{passive:true})});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}
ev.forEach(function(e){w.addEventListener(e,load,{passive:true})});
function later(){setTimeout(function(){(w.requestIdleCallback||function(c){c()})(load,{timeout:2000})},4500)}
if(d.readyState==='complete'){later()}else{w.addEventListener('load',later)}
})(window,document,'script','dataLayer','${GTM_ID}');`,
      },
      {
        /* Clinic chatbot widget (Neo Fertility bot, clinic code "NF"). Rendered as a plain
           <script> in the prerendered HTML because the widget reads its clinic code from
           document.currentScript. Whether it shows, and where its launcher sits, is set in
           the chatbot's own admin, not here.

           async, not defer: a deferred script can't run until the whole prerendered HTML has
           been parsed, so the launcher (which still needs two API round-trips after the script
           runs) only appeared once the page had finished. async runs it as soon as it arrives,
           so the download starts with the first bytes of HTML and the widget is ready before
           the app bundle hydrates. React 19 hoists async scripts to the top of <head>; that's
           fine — currentScript is still set for async classic scripts, and if <body> doesn't
           exist yet when it runs, the widget waits for DOMContentLoaded (which does not wait
           for the app's async module bundle). */
        src: "https://chatbot.neofollicletransplant.com/v1/widget/clinic.js",
        async: true,
        "data-clinic": "NF",
      },
      {
        /* Ryze Pixel (workspace analytics/attribution tag). Synchronous on purpose —
           no async or defer, so it runs before the page paints. */
        src: "https://px.get-ryze.ai/px.js?key=rz_pk_a9c0a68c1a2bc8302597e7bf843816e8",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {/* GTM noscript fallback — must be the first thing inside <body>. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-plum-900 focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar sourcePage={pathname} whatsappMessage={DEFAULT_WHATSAPP_MESSAGE} />
      <WhatsAppFloat sourcePage={pathname} whatsappMessage={DEFAULT_WHATSAPP_MESSAGE} />
      <SocialRail sourcePage={pathname} />
      <BookNowTab sourcePage={pathname} />
      <ClinicWelcomePopup sourcePage={pathname} />
    </QueryClientProvider>
  );
}
