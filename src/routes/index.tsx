import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading, StatStrip, FaqBlock } from "@/components/sections/blocks";
import { ROUTES } from "@/data/navigation";
import { pageMeta, jsonLd, websiteSchema, doctorSchema, faqSchema } from "@/lib/seo";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { DoctorAbout } from "@/components/sections/DoctorAbout";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { PatientGallery } from "@/components/sections/PatientGallery";
import { PatientReviews } from "@/components/sections/PatientReviews";
import { AppointmentMapForm } from "@/components/sections/AppointmentMapForm";
import { MarqueeBar } from "@/components/sections/MarqueeBar";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TreatmentGrid } from "@/components/sections/TreatmentGrid";
import { TabbedFeatureSection } from "@/components/sections/TabbedFeatureSection";
import type { TabbedFeatureTab } from "@/components/sections/TabbedFeatureSection";
import type { TreatmentItem } from "@/components/sections/TreatmentGrid";
import {
  Activity,
  Baby,
  CalendarClock,
  CalendarHeart,
  ClipboardCheck,
  Droplet,
  Droplets,
  FileHeart,
  FlaskConical,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Mars,
  Microscope,
  Ribbon,
  Scan,
  ScanLine,
  Scissors,
  ShieldCheck,
  ShieldPlus,
  Snowflake,
  Sparkles,
  Stethoscope,
  Syringe,
  TestTubes,
  Thermometer,
} from "lucide-react";

const TREATMENTS: TreatmentItem[] = [
  /* FERTILITY SOLUTIONS */
  {
    tag: "Before Pregnancy",
    title: "Preconception Checkup",
    copy: "A complete health check for both partners before you try to conceive, so your body is fully ready when the right time comes.",
    to: ROUTES.preconception,
    icon: ClipboardCheck,
    image: trPreconception,
    group: "fertility",
  },
  {
    tag: "Prenatal Care",
    title: "Pregnancy Care",
    copy: "Month-by-month expert care through every trimester: regular scans, personalised guidance, and a safe delivery plan for mother and baby.",
    to: ROUTES.pregnancyCare,
    icon: Baby,
    image: trPregnancyCare,
    group: "fertility",
  },
  {
    tag: "Birth Care",
    title: "Natural Delivery",
    copy: "Nutrition, movement and close monitoring through pregnancy so a natural birth stays within reach, with a caesarean kept for when it genuinely protects you.",
    to: ROUTES.naturalDelivery,
    icon: HandHeart,
    image: trNaturalDelivery,
    group: "fertility",
  },
  {
    tag: "Reproductive Choice",
    title: "Family Planning",
    copy: "Personalised advice on contraception, birth spacing, and reproductive health so you plan parenthood on your own terms and timeline.",
    to: ROUTES.familyPlanning,
    icon: CalendarHeart,
    image: trFamilyPlanning,
    group: "fertility",
  },
  {
    tag: "Diagnostic Imaging",
    title: "Pelvic Ultrasound Scan",
    copy: "A quick, painless scan to check your uterus, ovaries, and reproductive health, so we detect and address any issue early.",
    to: ROUTES.pelvicUltrasound,
    icon: ScanLine,
    image: trPelvicUltrasound,
    group: "fertility",
  },
  {
    tag: "Fertility Diagnosis",
    title: "Infertility Evaluation & Treatment",
    copy: "A step-by-step evaluation for couples trying to conceive, finding the real cause and building a treatment plan that actually works for you.",
    to: ROUTES.infertility,
    icon: Stethoscope,
    image: trFertilityDiagnosis,
    group: "fertility",
  },
  {
    tag: "Assisted Conception",
    title: "Intrauterine Insemination (IUI)",
    copy: "A simple, minimally invasive treatment that places healthy sperm directly in the uterus, boosting your chances of natural pregnancy.",
    to: ROUTES.iui,
    icon: Syringe,
    image: trIui,
    group: "fertility",
  },
  {
    tag: "Advanced IVF",
    title: "In-Vitro Fertilization (IVF)",
    copy: "One of the most effective fertility treatments. Eggs and sperm are combined in our lab, and a healthy embryo is placed back in the uterus.",
    to: ROUTES.ivf,
    icon: FlaskConical,
    image: trIvf,
    group: "fertility",
  },
  {
    tag: "Advanced Fertilisation",
    title: "Intracytoplasmic Sperm Injection (ICSI)",
    copy: "An advanced form of IVF where a single healthy sperm is injected directly into the egg, ideal when male fertility is a factor.",
    to: ROUTES.icsi,
    icon: Microscope,
    image: trIcsi,
    group: "fertility",
  },
  {
    tag: "Fertility Preservation",
    title: "Egg Freezing & Preservation",
    copy: "Freeze your healthy eggs today to protect your fertility for tomorrow, ideal if you are planning pregnancy later in life.",
    to: ROUTES.eggFreezing,
    icon: Snowflake,
    image: trEf,
    group: "fertility",
  },
  {
    tag: "Male Fertility",
    title: "Male Infertility Treatment",
    copy: "Male factors contribute to nearly half of all infertility cases. Our expert diagnosis and treatments improve sperm health and conception outcomes.",
    to: ROUTES.maleInfertility,
    icon: Mars,
    image: trMaleInfertility,
    group: "fertility",
  },
  {
    tag: "Donor Care",
    title: "Donor Egg & Sperm Programs",
    copy: "Donor programs help couples conceive when pregnancy is not possible with their own eggs or sperm, with complete privacy and compassionate support.",
    to: ROUTES.donor,
    icon: HandHeart,
    image: trDonor,
    group: "fertility",
  },
  {
    tag: "Hormonal Care",
    title: "PCOD Treatment",
    copy: "Expert care for ovarian cysts, irregular periods, and hormonal imbalance, combining lifestyle guidance and medical treatment to restore your cycle.",
    to: ROUTES.pcod,
    icon: Activity,
    image: trPcod,
    group: "fertility",
  },
  {
    tag: "Hormonal Disorder",
    title: "PCOS Treatment",
    copy: "Complete treatment for PCOS, tackling irregular periods, weight, acne, and fertility issues with a personalised hormonal reset plan.",
    to: ROUTES.pcos,
    icon: Sparkles,
    image: trPcos,
    group: "fertility",
  },

  /* GYNECOLOGY TREATMENTS */
  {
    tag: "Menstrual Health",
    title: "Abnormal Bleeding",
    copy: "Heavy, prolonged, or unusual bleeding is never normal. We find the cause and treat it, so you feel in control of your cycle again.",
    to: ROUTES.menstrual,
    hash: "abnormal_bleeding",
    icon: Droplets,
    image: trAbnormalBleeding,
    group: "gynecology",
  },
  {
    tag: "Period Pain",
    title: "Painful Periods",
    copy: "Severe period pain is not something you must live with. Expert diagnosis and treatment for lasting relief, cycle after cycle.",
    to: ROUTES.menstrual,
    hash: "constant_menstrual_pain",
    icon: Droplet,
    image: trPainfulPeriods,
    group: "gynecology",
  },
  {
    tag: "Cycle Disorders",
    title: "Irregular or Abnormal Periods",
    copy: "Missed, delayed, or unpredictable periods often signal deeper issues. We diagnose the root cause and help restore your natural rhythm.",
    to: ROUTES.menstrual,
    hash: "irregular_menstrual_cycles",
    icon: CalendarClock,
    image: trIrregularPeriods,
    group: "gynecology",
  },
  {
    tag: "Menopause Support",
    title: "Menopausal Care",
    copy: "Hot flashes, mood swings, and hormonal shifts. Expert menopause care with hormone therapy and lifestyle support for comfort at every stage.",
    to: ROUTES.menstrual,
    hash: "menopausal_disorders",
    icon: Thermometer,
    image: trMenopause,
    group: "gynecology",
  },
  {
    tag: "Sexual Health",
    title: "STI Diagnosis & Treatment",
    copy: "Confidential testing, accurate diagnosis, and expert treatment for all sexually transmitted infections, with judgement-free, completely private care.",
    to: ROUTES.sti,
    icon: TestTubes,
    image: trSti,
    group: "gynecology",
  },
  {
    tag: "Pelvic Infections",
    title: "PID Treatment",
    copy: "Treatment for reproductive-tract infections that can affect fertility if ignored. Early care protects your long-term reproductive health.",
    to: ROUTES.pid,
    icon: ShieldPlus,
    image: trPid,
    group: "gynecology",
  },
  {
    tag: "Intimate Health",
    title: "Vaginal Infection Care",
    copy: "Fast, confidential diagnosis and treatment for vaginal itching, infections, or unusual odour, so you feel fresh, healthy, and confident again.",
    to: ROUTES.vaginalInfection,
    icon: ShieldCheck,
    image: trVaginalInfection,
    group: "gynecology",
  },
  {
    tag: "Breast Health",
    title: "Breast Lump Evaluation",
    copy: "Early evaluation of breast lumps for peace of mind or timely action. Most lumps are harmless, but every one deserves expert attention.",
    to: ROUTES.breastLumps,
    icon: Ribbon,
    image: trBreastLump,
    group: "gynecology",
  },
  {
    tag: "Sexual Wellness",
    title: "Pain During Intercourse",
    copy: "Painful sex is common and treatable. We identify the cause with sensitivity and offer effective, lasting solutions. No judgement, only care.",
    to: ROUTES.painDuringSex,
    icon: HeartPulse,
    image: trPainIntercourse,
    group: "gynecology",
  },
  {
    tag: "Pregnancy Termination",
    title: "Medical Termination of Pregnancy (MTP)",
    copy: "Safe, legal, and completely confidential pregnancy termination, with medical expertise and emotional support at every step of your decision.",
    to: ROUTES.mtp,
    icon: FileHeart,
    image: trMtp,
    group: "gynecology",
  },
  {
    /* Shortened from "Minimally Invasive Surgery": the tag pill is a single line of
       11px uppercase with wide tracking, and past ~22 characters it wraps inside the
       rounded chip at the narrowest card width. */
    tag: "Minimally Invasive",
    title: "Hysteroscopy",
    copy: "A no-incision procedure that lets doctors examine your uterus and treat fibroids, polyps, or bleeding, with same-day recovery.",
    to: ROUTES.hysteroscopy,
    icon: Scan,
    image: trHysteroscopy,
    group: "gynecology",
  },
  {
    tag: "Keyhole Surgery",
    title: "Laparoscopy",
    copy: "Minimally invasive keyhole surgery for endometriosis, fibroids, and blocked tubes. Smaller cuts, faster healing, and better outcomes.",
    to: ROUTES.laparoscopy,
    icon: Scissors,
    image: trLaparoscopy,
    group: "gynecology",
  },
];

import trPreconception from "@/assets/treatment-preconception.webp";
import trPregnancyCare from "@/assets/treatment-pregnancy-care.webp";
import trNaturalDelivery from "@/assets/treatment-natural-delivery.webp";
import trFamilyPlanning from "@/assets/treatment-family-planning.webp";
import trPelvicUltrasound from "@/assets/treatment-pelvic-ultrasound.webp";
import trFertilityDiagnosis from "@/assets/treatment-fertility-diagnosis.webp";
import trIui from "@/assets/treatment-iui.webp";
import trIvf from "@/assets/treatment-ivf.webp";
import trIcsi from "@/assets/treatment-icsi.webp";
import trEf from "@/assets/treatment-egg-freezing.webp";
import trMaleInfertility from "@/assets/treatment-male-infertility.webp";
import trDonor from "@/assets/treatment-donor.webp";
import trPcod from "@/assets/treatment-pcod.webp";
import trPcos from "@/assets/treatment-pcos.webp";
import trAbnormalBleeding from "@/assets/treatment-abnormal-bleeding.webp";
import trPainfulPeriods from "@/assets/treatment-painful-periods.webp";
import trIrregularPeriods from "@/assets/treatment-irregular-periods.webp";
import trMenopause from "@/assets/treatment-menopausal-care.webp";
import trSti from "@/assets/treatment-sti.webp";
import trPid from "@/assets/treatment-pid.webp";
import trVaginalInfection from "@/assets/treatment-vaginal-infection.webp";
import trBreastLump from "@/assets/treatment-breast-lump.webp";
import trPainIntercourse from "@/assets/treatment-pain-intercourse.webp";
import trMtp from "@/assets/treatment-mtp.webp";
import trHysteroscopy from "@/assets/treatment-hysteroscopy.webp";
import trLaparoscopy from "@/assets/treatment-laparoscopy.webp";
import faqImage from "@/assets/faq-mother-newborn.webp";
import pathwayTrying from "@/assets/pathway-trying.webp";
import pathwayIrregular from "@/assets/pathway-irregular.webp";
import pathwayEggFreezing from "@/assets/pathway-egg-freezing.webp";
import pathwayFailedIvf from "@/assets/pathway-failed-ivf.webp";
import serviceFertility from "@/assets/ivf-consultation.webp";
import serviceHormonal from "@/assets/meno-consultation.webp";
import serviceGynecology from "@/assets/scan-transvaginal.webp";
import servicePregnancy from "@/assets/visit-2nd-and-3rd-trimester.webp";
import heroPoster from "@/assets/hero-mother-baby-poster.webp";

const FAQS = [
  {
    q: "Where is Neo Fertility Clinic located?",
    a: "Neo Fertility Clinic is at 1st floor, Scorpio House, Marathahalli Bridge Service Road, Munnekolala, opposite Purva Apartments, Bengaluru 560037. It is on the service road beside Marathahalli Bridge and is open Monday and Wednesday to Sunday from 10 AM to 7 PM (closed Tuesdays).",
  },
  {
    q: "Who is the fertility specialist at Neo Fertility Clinic?",
    a: "Dr. Payal Mahapatra, MBBS, DGO, DNB in Obstetrics and Gynecology, with a Fellowship in Reproductive Medicine from IIRRH. She has 18 years of clinical experience and is a member of ISAR and FOGSI.",
  },
  {
    q: "What fertility treatments are available in Marathahalli?",
    a: "IVF, IUI, ICSI, egg freezing and preservation, male fertility treatment including TESA and PESA sperm retrieval, donor egg and sperm programmes, ovulation induction, hysteroscopy and laparoscopic surgery for infertility.",
  },
  {
    q: "How much does IVF cost in Bangalore?",
    a: "At Neo Fertility Clinic a standard IVF cycle is between one lakh and two lakh rupees, with initial consultation and tests at three to five thousand. ICSI adds thirty to fifty thousand. Medication is the largest variable. Written estimates are given at the first consultation and EMI options are available.",
  },
  {
    q: "Do I need a referral to book a fertility consultation?",
    a: "No. You can book directly by phone, WhatsApp or online. Bring any previous scans, hormone reports and semen analysis results, however old, because they usually save repeating tests.",
  },
  {
    q: "Is the clinic open on Sundays?",
    a: "Yes. Neo Fertility Clinic is open Monday and Wednesday to Sunday from 10 AM to 7 PM and is closed Tuesdays. This matters during a treatment cycle, because follicular tracking and stimulation monitoring run on the cycle, not the calendar.",
  },
];

/* Tab labels are short plain-language versions of each title, which stays as the panel
   heading. Bullets are lifted verbatim from the page each pathway already links to, so
   nothing clinical is authored here — see the CheckList on each linked route. */
const SEGMENTS: TabbedFeatureTab[] = [
  {
    id: "trying",
    label: "Trying to conceive",
    icon: <HeartHandshake />,
    panel: {
      title: "Trying for 12 months, or 6 months if you are over 35",
      description:
        "Start with a fertility evaluation for both partners. Hormones, ultrasound, tubal patency and semen analysis in the first cycle.",
      bullets: [
        "Ovulation disorders",
        "Blocked fallopian tubes",
        "Endometriosis",
        "Poor egg quality",
      ],
      cta: { label: "Fertility evaluation", href: ROUTES.infertility },
      image: {
        src: pathwayTrying,
        alt: "Parents holding their newborn, foreheads touching",
      },
    },
  },
  {
    id: "cycles",
    label: "Irregular cycles",
    icon: <Activity />,
    panel: {
      title: "Irregular periods, PCOS, endometriosis or fibroids",
      description:
        "Start with a hormonal and gynecological assessment so the cycle is understood before any fertility treatment is discussed.",
      bullets: [
        "Irregular, infrequent or absent periods",
        "Difficulty conceiving",
        "Excess facial or body hair (hirsutism)",
        "Weight gain, particularly around the abdomen",
      ],
      cta: { label: "PCOS and PCOD care", href: ROUTES.pcos },
      image: {
        src: pathwayIrregular,
        alt: "Woman holding a calendar with question marks over missed period dates",
      },
    },
  },
  {
    id: "preserve",
    label: "Fertility preservation",
    icon: <Snowflake />,
    panel: {
      title: "Not ready for a family yet, but want to protect the option",
      description:
        "Start with ovarian reserve testing, then decide about egg freezing with real numbers rather than guesswork.",
      bullets: [
        "Preserve fertility before age-related decline",
        "Medical reasons such as cancer treatment or surgery",
        "Personal or career planning",
        "Eggs can be frozen for future treatment cycles",
      ],
      cta: { label: "Egg freezing", href: ROUTES.eggFreezing },
      image: {
        src: pathwayEggFreezing,
        alt: "Two pairs of adult hands cupped around a newborn's feet",
      },
    },
  },
  {
    id: "second-opinion",
    label: "Second opinion",
    icon: <Microscope />,
    panel: {
      title: "A failed IVF cycle or repeated miscarriage elsewhere",
      description:
        "Bring your records for a second opinion and a full cycle review. We tell you what we would change and why.",
      bullets: [
        "Blocked or damaged fallopian tubes",
        "Ovulation disorders such as PCOS and irregular periods",
        "Low sperm count or poor sperm quality",
        "Unexplained infertility, where no medical reason is found",
      ],
      cta: { label: "IVF treatment", href: ROUTES.ivf },
      image: {
        src: pathwayFailedIvf,
        alt: "Woman standing between empty cots after a failed IVF cycle",
      },
    },
  },
];

/* The "What we do" band is hidden for now. Typed as boolean rather than left as a literal
   so TypeScript does not narrow it to `false` and mark the whole block unreachable — flip
   this to true to bring the section back exactly as it was. */
const SHOW_WHAT_WE_DO: boolean = false;

const SERVICES = [
  {
    title: "Fertility treatment",
    copy: "IVF, IUI, ICSI, egg freezing, male fertility treatment including surgical sperm retrieval, and donor egg and sperm programmes.",
    to: ROUTES.fertilitySolutions,
    image: serviceFertility,
    alt: "Couple in a fertility consultation with Dr. Payal Mahapatra",
  },
  {
    title: "Hormonal and reproductive health",
    copy: "PCOS and PCOD, thyroid-related cycle disorders, irregular and heavy periods, endometriosis and menopause care.",
    to: ROUTES.pcos,
    image: serviceHormonal,
    alt: "Doctor discussing hormonal and reproductive health with a patient",
  },
  {
    title: "Gynecology and surgery",
    copy: "Hysteroscopy, laparoscopic surgery for infertility, pelvic ultrasound and follicular studies, infection treatment and breast health.",
    to: ROUTES.gynecologyTreatments,
    image: serviceGynecology,
    alt: "Transvaginal ultrasound scan being performed at the clinic",
  },
  {
    title: "Pregnancy care",
    copy: "Preconception health checks, complete antenatal care and high-risk pregnancy management, including IVF pregnancies.",
    to: ROUTES.pregnancyCare,
    image: servicePregnancy,
    alt: "Pregnant woman during a routine antenatal check",
  },
];

/* `short` is a compression of `copy` for the narrow desktop columns — five across
   leaves roughly 200px of text width, which the full paragraphs cannot take. */
const STEPS = [
  {
    title: "Full evaluation, both partners",
    short: "Both partners tested in week one, not month three.",
    copy: "Hormone profile, pelvic ultrasound, tubal patency testing and semen analysis. The male partner is tested in week one, not month three. One to two cycles.",
  },
  {
    title: "A named diagnosis",
    short: "A cause, or an honest “unexplained”, in plain language.",
    copy: "You are told what the cause is, or told honestly that it is unexplained. Results are explained in plain language, not handed over as a printout.",
  },
  {
    title: "The simplest effective treatment first",
    short: "Ovulation induction before IUI. IUI before IVF.",
    copy: "Ovulation induction and timed intercourse before IUI. IUI before IVF. IVF when the diagnosis makes it the right first step, not by default.",
  },
  {
    title: "A defined review point",
    short: "Agreed upfront: 3–4 IUI cycles or one IVF cycle, then review.",
    copy: "Agreed at the outset. Three to four IUI cycles, or one IVF cycle, then a formal review rather than an indefinite continuation.",
  },
  {
    title: "Continuity through pregnancy",
    short: "The same doctor sees the pregnancy through to delivery.",
    copy: "The doctor who treated your infertility manages the pregnancy that follows, through to delivery.",
  },
];

export const Route = createFileRoute("/")({
  /* robots, og:locale and the geo.* pair used to be appended here by hand. pageMeta now
     emits them on every route, so repeating them locally would render each tag twice. */
  head: () => {
    const meta = pageMeta({
      title: "Neo Fertility - Best IVF Clinic in Marathahalli - Bangalore",
      description:
        "Fertility and IVF care in Marathahalli and Whitefield, Bangalore. IVF, IUI, ICSI, egg freezing and PCOS care with Dr. Payal Mahapatra. Open Monday and Wednesday to Sunday, closed Tuesdays.",
      path: ROUTES.home,
    });
    return {
      ...meta,
      links: [
        ...meta.links,
        /* The hero video's poster is the home page's LCP element. A poster is only
           discovered once the <video> is parsed, so it is preloaded at high priority
           from <head> instead of waiting its turn behind the stylesheet and scripts. */
        {
          rel: "preload",
          as: "image",
          href: heroPoster,
          type: "image/webp",
          fetchPriority: "high",
        },
      ],
      scripts: [
        /* clinicSchema is emitted site-wide from __root.tsx — repeating it here would put
           two identical @id nodes in one document. */
        jsonLd(websiteSchema),
        jsonLd(doctorSchema),
        jsonLd(faqSchema(FAQS)),
      ],
    };
  },

  component: Home,
});

function Home() {
  return (
    <>
      <HeroVideo />
      <MarqueeBar />

      <DoctorAbout />

      {/* Experience — sits directly under the doctor section: these are her numbers, so
          they belong with her. No heading: each figure carries its own label directly
          beneath it. */}
      <section aria-label="Experience and clinical volume" className="bg-pink-25 section-y">
        <div className="container-page">
          <StatStrip />
        </div>
      </section>

      {/* Treatments */}
      <TreatmentGrid
        eyebrow="Services We Offer"
        title="Advanced Fertility Treatments for Every Path to Parenthood"
        items={TREATMENTS}
        closing={{ heading: "Confused? Consult us." }}
      />

      {/* Who we help */}
      {/* No background override: the component already defaults --tfs-section-bg to
          pink-25, the same greyish tint the stat strip and patient reviews use. */}
      <TabbedFeatureSection
        eyebrow="Personalised Conception Plans"
        sectionTitle={
          <>
            <span className="block font-semibold">Four ways people arrive here,</span>
            <span className="block font-normal text-pink-700 italic">
              four different starting points
            </span>
          </>
        }
        tabs={SEGMENTS}
      />

      {/* Continues the tabbed section's background — this link belongs to it, and a white
          strip here would read as a separate band. */}
      {/* pb only — the tabbed section above already carries the section-y top padding,
          and this link is the tail of that section rather than a band of its own. */}
      <div className="bg-pink-25 pb-12 lg:pb-18">
        <div className="container-page flex justify-center">
          <Link
            to={ROUTES.whoWeHelp}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 font-medium text-pink-700 transition-colors hover:bg-pink-50"
          >
            See all patient pathways <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      {/* What we do — hidden, see SHOW_WHAT_WE_DO */}
      {SHOW_WHAT_WE_DO && (
        <section className="bg-pink-25 section-y">
          <div className="container-page">
            <SectionHeading
              eyebrow="What we do"
              title="Fertility, hormones, surgery and pregnancy in one practice"
            />
            <div className="mt-10">
              <ServiceCards items={SERVICES} />
            </div>
          </div>
        </section>
      )}

      {/* How we work */}
      <section className="section-y">
        <div className="container-page">
          <div className="mx-auto max-w-[52rem] text-center">
            <p className="eyebrow">How we work</p>
            <h2 className="mt-3 text-[1.75rem] leading-[1.1] text-plum-900 sm:text-[2.25rem] lg:text-[2.75rem]">
              <span className="block font-semibold">A sequence you can see</span>
              <span className="block font-normal italic text-pink-700">
                from the first consultation
              </span>
            </h2>
          </div>

          <ProcessTimeline steps={STEPS} />

          <PatientGallery />
        </div>
      </section>

      <AppointmentMapForm sourcePage="home_band" />

      <FaqBlock
        items={FAQS}
        heading="Frequently asked questions"
        image={{
          src: faqImage,
          alt: "A mother in profile looking down at her sleeping newborn held against her chest",
          width: 784,
          height: 1168,
        }}
      />

      <PatientReviews />
    </>
  );
}
