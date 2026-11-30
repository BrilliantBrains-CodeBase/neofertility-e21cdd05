import { Link } from "@tanstack/react-router";
import { Prose } from "@/components/sections/ServicePage";
import { ROUTES } from "@/data/navigation";
import { CLINIC } from "@/lib/clinic";
import cover from "@/assets/blogs/amh-test-ovarian-reserve-results.webp";
import ogCover from "@/assets/og/og-blog-amh-test-ovarian-reserve.jpg";
import avatar from "@/assets/dr-payal-avatar.webp";
import type { BlogPostMeta } from "./types";

/* eslint-disable react-refresh/only-export-components --
   A post module is metadata plus its body by design; splitting `meta` into a second
   file per post would double the content tree to satisfy a dev-only HMR rule. */
export const meta: BlogPostMeta = {
  slug: "amh-test-ovarian-reserve-results",
  title: "AMH Test and Ovarian Reserve: What Your Results Mean",
  excerpt:
    "Learn what an ovarian reserve test measures, how to read AMH and follicle count results, what they cannot tell you and how they guide treatment.",
  intro:
    "An ovarian reserve test is one of the most common tests in a fertility workup, and one of the most misunderstood. A single AMH number can cause a lot of worry, yet it answers a narrower question than many women think. Knowing what the test can and cannot tell you helps you read your result calmly.",
  category: "Fertility",
  readMinutes: 5, // 1,030 words
  author: { name: CLINIC.doctor, avatar },
  cover: {
    src: cover,
    alt: "Illustration of ovarian follicles and an AMH blood test",
    width: 720,
    height: 360,
    ogSrc: ogCover,
  },
  metaTitle: "AMH Test and Ovarian Reserve: What Results Mean",
  metaDescription:
    "Learn what an ovarian reserve test measures, how to read AMH and follicle count results, what they cannot tell you and how they guide treatment.",
  related: [
    { label: "Fertility assessment", to: ROUTES.fertilityAssessment },
    { label: "Egg freezing", to: ROUTES.eggFreezing },
    { label: "IVF treatment", to: ROUTES.ivf },
    { label: "Neo Fertility home", to: ROUTES.home },
    { label: "Contact and directions", to: ROUTES.contact },
  ],
  cta: {
    heading: "Want your AMH results explained?",
    copy: "Book a consultation with Dr. Payal Mahapatra at our Marathahalli or Whitefield clinic for an assessment of both partners.",
    sourcePage: "blog-amh-test-ovarian-reserve",
    whatsappMessage:
      "Hi, I read your article on the AMH test and ovarian reserve and would like my results explained.",
  },
  faqs: [
    {
      q: "Can I get pregnant naturally with low AMH?",
      a: "Yes, many women with low AMH conceive naturally. AMH reflects egg quantity, not quality, so it does not predict your monthly chance of conceiving.",
    },
    {
      q: "When should I take an AMH test?",
      a: "AMH can usually be tested on any day of the cycle. Other tests, such as FSH and the follicle count scan, are usually done early in the cycle.",
    },
    {
      q: "Can I increase my AMH level?",
      a: "There is no proven way to raise AMH or increase the number of eggs. A healthy lifestyle supports overall fertility, but it does not reverse ovarian reserve.",
    },
    {
      q: "Does a high AMH mean better fertility?",
      a: "Not necessarily. A high AMH can be linked to PCOS, which may affect ovulation. Your doctor will read it alongside your other results.",
    },
    {
      q: "Should every woman test her ovarian reserve?",
      a: "Not every woman needs it. It is most useful when you are trying to conceive, planning fertility treatment or considering egg freezing.",
    },
  ],
};

const linkClass = "text-pink-700 underline";

export function Body() {
  return (
    <>
      <Prose>
        <p>
          This guide explains what ovarian reserve means, which tests measure it, how to read the
          results and how they guide treatment decisions.
        </p>
      </Prose>

      <Prose title="What Is Ovarian Reserve?">
        <p>
          Ovarian reserve describes the number of eggs a woman has left in her ovaries. Every woman
          is born with a fixed supply, which falls steadily over time. The rate of decline varies
          between women, so two women of the same age can have quite different reserves. Ovarian
          reserve is about quantity. It does not directly measure egg quality, which depends mostly
          on age.
        </p>
      </Prose>

      <Prose title="Types of Ovarian Reserve Test">
        <p>
          <strong>AMH (anti-Müllerian hormone).</strong> A blood test. AMH is made by small, growing
          follicles in the ovaries, so its level reflects how many are present. It can usually be
          done on any day of the cycle.
        </p>
        <p>
          <strong>Antral follicle count (AFC).</strong> A vaginal ultrasound scan, usually early in
          the cycle, counts the small follicles visible in both ovaries.
        </p>
        <p>
          <strong>FSH and estradiol.</strong> Blood tests, usually done on day two or three of the
          cycle, add to the picture.
        </p>
        <p>
          Doctors usually read these together, along with age, rather than relying on one number.
          Our{" "}
          <Link to={ROUTES.fertilityAssessment} className={linkClass}>
            fertility assessment
          </Link>{" "}
          page explains how these tests fit into a full workup.
        </p>
      </Prose>

      <Prose title="What Your Results Can Tell You">
        <ul className="list-disc space-y-2 pl-5">
          <li>A rough estimate of egg quantity compared with other women of your age.</li>
          <li>How your ovaries may respond to stimulation medicines in IVF or egg freezing.</li>
          <li>What medicine dose may suit you if you go ahead with treatment.</li>
          <li>Whether to think about timing, for example if you are considering egg freezing.</li>
        </ul>
      </Prose>

      <Prose title="What Your Results Cannot Tell You">
        <ul className="list-disc space-y-2 pl-5">
          <li>Egg quality. This is linked mostly to age, not to AMH.</li>
          <li>
            Your chance of conceiving naturally this month. Women with a low AMH can still conceive
            naturally.
          </li>
          <li>The exact age you will reach menopause.</li>
        </ul>
        <p>
          This is why a low AMH on its own is not a reason to panic, and a normal AMH is not a
          promise.
        </p>
      </Prose>

      <Prose title="Reading Low and High AMH Levels">
        <p>
          A lower AMH than expected for your age suggests a smaller reserve. Your doctor may suggest
          not delaying treatment if you hope to conceive, or may discuss egg freezing if you plan to
          wait. Our{" "}
          <Link to={ROUTES.eggFreezing} className={linkClass}>
            egg freezing
          </Link>{" "}
          page explains that option. A higher AMH can be seen in women with PCOS, where many small
          follicles are present. In IVF, a high AMH means the ovaries may respond strongly, so doses
          need care.
        </p>
        <p>
          Results can vary between laboratories. Hormonal contraception and some conditions can also
          lower AMH for a time, so tell your doctor about any medicines.
        </p>
      </Prose>

      <Prose title="Anovulation and Ovarian Reserve">
        <p>
          Ovarian reserve is about how many eggs remain. Anovulation is about whether an egg is
          released each month. They are different problems. Anovulation can be caused by PCOS,
          thyroid problems, high prolactin, very low or high body weight, or stress. Anovulation
          treatment depends on the cause and may include treating a hormone problem or using
          medicines that encourage ovulation, with scans to track the response.
        </p>
      </Prose>

      <Prose title="Secondary Infertility Treatment">
        <p>
          Secondary infertility means difficulty conceiving after a previous pregnancy. Many couples
          are surprised by it, since they conceived before. Things may have changed since then: age,
          ovarian reserve, scarring after a caesarean or infection, new conditions such as fibroids,
          or changes in the male partner's sperm. Secondary infertility treatment starts with
          testing both partners again, including an ovarian reserve test, rather than assuming the
          same path will work.
        </p>
      </Prose>

      <Prose title="How Results Guide Female Infertility Treatment">
        <p>
          Ovarian reserve results help shape female infertility treatment. They help decide whether
          to try simpler options first or move to IVF sooner, which stimulation protocol to use and
          what dose to start with. For women with a very low reserve, a doctor may also discuss
          donor eggs. Our page on{" "}
          <Link to={ROUTES.ivf} className={linkClass}>
            IVF treatment
          </Link>{" "}
          explains how the cycle is planned.
        </p>
      </Prose>

      <Prose title="Finding an AMH Test Near You">
        <p>
          If you are searching for an AMH test near me, any good laboratory can run the blood test.
          The more important step is having a doctor read it alongside your age, scan findings and
          history. A number without that context can mislead.
        </p>
      </Prose>

      <Prose title="Conclusion">
        <h3 className="text-[1.25rem] text-plum-900">
          Understand Your Ovarian Reserve With Expert Guidance
        </h3>
        <p>
          An ovarian reserve test is a useful guide, not a verdict. It helps plan treatment and
          timing, but it does not measure egg quality or predict whether you will conceive. Results
          are best read by a doctor alongside your age, scan findings and history.
        </p>
        <p>
          At Neo Fertility Clinic, Bangalore, we focus on explaining results clearly and planning
          next steps around each woman's individual needs. If you'd like your AMH results explained,
          or want an assessment of both partners, you can consult our team at our clinics in
          Munnekolala, near Marathahalli Bridge, and on Sadaramangala Main Road, Whitefield,
          Bengaluru. For appointments or enquiries, contact us at{" "}
          <a href={CLINIC.phoneHref} className={linkClass}>
            {CLINIC.phoneDisplay}
          </a>{" "}
          or visit{" "}
          <Link to={ROUTES.home} className={linkClass}>
            neofertility.co.in
          </Link>
          .
        </p>
        <p className="text-[0.875rem] italic">
          This article is for general information and does not replace an in-person consultation.
          Suitability and results vary from person to person.
        </p>
      </Prose>
    </>
  );
}
