import { Link } from "@tanstack/react-router";
import { Prose } from "@/components/sections/ServicePage";
import { ROUTES } from "@/data/navigation";
import { CLINIC } from "@/lib/clinic";
import cover from "@/assets/blogs/donor-egg-ivf-who-it-suits.webp";
import ogCover from "@/assets/og/og-blog-donor-egg-ivf.jpg";
import avatar from "@/assets/dr-payal-avatar.webp";
import type { BlogPostMeta } from "./types";

/* eslint-disable react-refresh/only-export-components --
   A post module is metadata plus its body by design; splitting `meta` into a second
   file per post would double the content tree to satisfy a dev-only HMR rule. */
export const meta: BlogPostMeta = {
  slug: "donor-egg-ivf-who-it-suits",
  title: "Donor Egg IVF: Who It Suits and How the Process Works",
  excerpt:
    "Learn who donor egg IVF may suit, how the process works step by step, how donors are screened under Indian law and what to consider emotionally.",
  intro:
    "For some women, IVF with their own eggs is unlikely to work, or is not possible at all. Donor egg IVF offers another route to pregnancy, using eggs from a screened donor and, usually, sperm from the woman's partner. It is a significant decision, medically and emotionally, and it helps to understand each part of it before you begin.",
  category: "IVF",
  readMinutes: 4, // 860 words
  author: { name: CLINIC.doctor, avatar },
  cover: {
    src: cover,
    alt: "Illustration of the donor egg IVF process from donation to embryo transfer",
    width: 720,
    height: 360,
    ogSrc: ogCover,
  },
  metaTitle: "Donor Egg IVF: Who It Suits and How It Works",
  metaDescription:
    "Learn who donor egg IVF may suit, how the process works step by step, how donors are screened under Indian law and what to consider emotionally.",
  related: [
    { label: "Donor eggs and sperm programme", to: ROUTES.donor },
    { label: "IVF treatment", to: ROUTES.ivf },
    { label: "IVF cost in Bangalore", to: ROUTES.ivfCost },
    { label: "AMH test and ovarian reserve", to: ROUTES.blogAmhOvarianReserve },
    { label: "Neo Fertility home", to: ROUTES.home },
    { label: "Contact and directions", to: ROUTES.contact },
  ],
  cta: {
    heading: "Considering IVF with donor eggs?",
    copy: "Book a consultation with Dr. Payal Mahapatra at our Marathahalli or Whitefield clinic to talk through the process, the law and the decision.",
    sourcePage: "blog-donor-egg-ivf",
    whatsappMessage:
      "Hi, I read your article on donor egg IVF and would like to book a consultation.",
  },
  faqs: [
    {
      q: "Will the baby share my genes in donor egg IVF?",
      a: "No. The baby shares genes with the egg donor and the sperm provider. You carry the pregnancy, and your body supports the baby's growth.",
    },
    {
      q: "Can I choose my egg donor?",
      a: "Donors are matched through registered ART banks, often by blood group and physical features. Donor identity is kept confidential under Indian law.",
    },
    {
      q: "Is donor egg IVF legal in India?",
      a: "Yes. It is regulated under the Assisted Reproductive Technology (Regulation) Act, 2021, which sets rules for donors, clinics and consent.",
    },
    {
      q: "Who is the legal mother after donor egg treatment?",
      a: "Under the ART Act, the child is treated as the child of the couple who underwent treatment. The donor gives up all parental rights.",
    },
    {
      q: "Is counselling needed before using donor eggs?",
      a: "It is strongly advised. Counselling helps couples think through the emotional side and questions about telling their child in future.",
    },
  ],
};

const linkClass = "text-pink-700 underline";

export function Body() {
  return (
    <>
      <Prose>
        <p>
          This guide explains who it may suit, how the process works, how donors are screened under
          Indian law and what couples often weigh up.
        </p>
      </Prose>

      <Prose title="What Is Donor Egg IVF?">
        <p>
          In this treatment, eggs are collected from a healthy donor and fertilised in the
          laboratory, usually with the partner's sperm. The resulting embryo is placed in the uterus
          of the woman who will carry the pregnancy. She carries and gives birth to the baby,
          although the baby does not share her genes. Our{" "}
          <Link to={ROUTES.donor} className={linkClass}>
            donor eggs and sperm programme
          </Link>{" "}
          page explains how the clinic manages donor treatment.
        </p>
      </Prose>

      <Prose title="Who IVF with Donor Eggs May Suit">
        <p>A doctor may discuss IVF with donor eggs when:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Ovarian reserve is very low.</strong> Very few eggs remain, so a woman's own
            eggs are unlikely to work.
          </li>
          <li>
            <strong>Ovaries have stopped working early.</strong> This includes premature ovarian
            insufficiency or early menopause.
          </li>
          <li>
            <strong>Egg quality is a repeated problem.</strong> Several IVF cycles have not worked,
            and egg quality is the likely reason.
          </li>
          <li>Chemotherapy or radiation has affected the ovaries.</li>
          <li>There is a genetic condition that a woman does not want to pass on.</li>
          <li>Age has reduced egg quality to the point where own-egg IVF has little chance.</li>
        </ul>
        <p>
          Donor eggs are not usually a first step. Doctors normally consider them after testing and,
          often, after other treatments.
        </p>
      </Prose>

      <Prose title="How Donors Are Screened Under Indian Law">
        <p>
          Egg donation in India is regulated by the Assisted Reproductive Technology (Regulation)
          Act, 2021. Under the Act, an egg donor must be between 23 and 35 years old, must have been
          married and must have at least one living child of her own. A woman can donate only once
          in her lifetime, and the number of eggs that can be retrieved from her is limited. Donors
          are sourced through registered ART banks, and their identity is kept confidential. Donors
          are also screened for medical, genetic and infectious conditions. Your clinic should
          explain the current rules in full at your consultation.
        </p>
      </Prose>

      <Prose title="The Process, Step by Step">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Consultation and counselling.</strong> Your history, tests and the reasons for
            donor eggs are discussed, along with the emotional side.
          </li>
          <li>
            <strong>Tests for the recipient.</strong> The uterus is checked, often with a scan and
            sometimes a hysteroscopy, along with general health tests.
          </li>
          <li>
            <strong>Donor matching.</strong> A donor is matched through a registered ART bank, often
            by blood group and physical features.
          </li>
          <li>
            <strong>Preparing the uterus.</strong> The recipient takes hormone medicines to build up
            the lining of the uterus.
          </li>
          <li>
            <strong>Donor stimulation and egg retrieval.</strong> The donor has stimulation
            injections and a short retrieval procedure.
          </li>
          <li>
            <strong>Fertilisation.</strong> The eggs are fertilised with the partner's sperm, often
            using ICSI.
          </li>
          <li>
            <strong>Embryo transfer.</strong> An embryo is placed in the recipient's uterus. Others
            may be frozen.
          </li>
          <li>
            <strong>Pregnancy test.</strong> Usually about two weeks later.
          </li>
        </ol>
        <p>
          For a fuller view of each stage of a cycle, see our page on{" "}
          <Link to={ROUTES.ivf} className={linkClass}>
            IVF treatment
          </Link>
          .
        </p>
      </Prose>

      <Prose title="What Affects the Outcome">
        <p>
          The chance of pregnancy with donor eggs depends mostly on the donor's age and egg quality,
          since donors are younger women. The health of the recipient's uterus, the quality of the
          embryos and the partner's sperm also matter. A woman's own age matters less for egg
          quality in donor cycles, but it still affects her health in pregnancy. Pregnancy at an
          older age carries higher risks, so doctors check overall health carefully before
          treatment.
        </p>
      </Prose>

      <Prose title="Legal Parenthood">
        <p>
          Under the ART Act, a child born through this route is treated as the child of the couple
          who underwent treatment. The donor gives up all parental rights. This is set out in the
          written consent forms that both the couple and the donor sign. Ask your clinic to walk you
          through the consent forms before you sign them.
        </p>
      </Prose>

      <Prose title="The Emotional Side of Using Donor Eggs">
        <p>
          Choosing donor eggs can bring mixed feelings. Some women feel grief at not using their own
          eggs, even when they feel sure about the decision. Couples also think about whether and
          how to tell their child in future. These feelings are normal. Counselling before treatment
          gives you space to talk them through, and many couples find it helpful.
        </p>
      </Prose>

      <Prose title="Understanding the Cost">
        <p>
          This route usually costs more than IVF with a woman's own eggs, because it includes the
          donor's medicines, monitoring, retrieval and the bank's screening and insurance. Ask for a
          written estimate that lists each part. Our{" "}
          <Link to={ROUTES.ivfCost} className={linkClass}>
            IVF cost in Bangalore
          </Link>{" "}
          page explains the factors that shape treatment costs.
        </p>
      </Prose>

      <Prose title="Choosing an IVF Center Near You">
        <p>
          Couples often search for the best IVF specialist in Bangalore, the best IVF doctor in
          Bangalore or an IVF center near me. For donor treatment in particular, check that the
          clinic is registered under the ART Act, works with a registered ART bank, offers
          counselling and explains the consent process clearly.
        </p>
      </Prose>

      <Prose title="Conclusion">
        <h3 className="text-[1.25rem] text-plum-900">Make an Informed, Supported Decision</h3>
        <p>
          Donor egg IVF can offer a real path to pregnancy when a woman's own eggs are unlikely to
          work. It is a personal decision that deserves careful thought, honest medical advice,
          emotional support and a clear understanding of the legal framework.
        </p>
        <p>
          At Neo Fertility Clinic, Bangalore, we focus on explaining each option openly and
          supporting couples through the decision at their own pace. If you're considering IVF with
          donor eggs or have questions about the process, you can consult our team at our clinic in
          Munnekolala, near Marathahalli Bridge, Bengaluru. For appointments or enquiries, contact
          us at{" "}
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
