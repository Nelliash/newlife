"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useState, type FormEvent } from "react";
import type { ProcedureData } from "@/app/content/procedures";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function PhoneIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M7.6 3.9c.5-1.1 1.7-1.7 2.9-1.4l1.7.4c.9.2 1.6 1 1.6 2v2c0 .8-.5 1.6-1.2 1.9l-1.1.5c.7 1.5 1.8 2.9 3.2 4.1 1.4 1.2 3 2.1 4.7 2.6l.4-1.2c.3-.8 1.1-1.4 2-1.4h2c1 0 1.8.7 2 1.6l.4 1.7c.3 1.2-.3 2.4-1.4 2.9-1.7.8-3.7 1-5.8.4-2.2-.6-4.6-1.9-6.8-3.8-2.2-1.8-3.9-4-5-6.1-1.1-2.1-1.4-4.2-.6-6.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M6 10l2.5 2.5L14 7"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const STAR_PATH =
  "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

function FilledStarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

function StarPartialIcon({
  fraction,
  ...props
}: React.SVGProps<SVGSVGElement> & { fraction: number }) {
  const id = useId();
  const width = 24 * Math.max(0, Math.min(1, fraction));
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <clipPath id={id}>
          <rect x="0" y="0" width={width} height="24" />
        </clipPath>
      </defs>
      <path d={STAR_PATH} clipPath={`url(#${id})`} fill="currentColor" stroke="none" />
      <path d={STAR_PATH} fill="none" />
    </svg>
  );
}

function ConsultationForm({
  idPrefix = "",
  wrapperId,
}: {
  idPrefix?: string;
  wrapperId?: string;
}) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    interest: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const errors = useMemo<FormErrors>(() => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) next.fullName = "Full name is required.";
    if (!values.email.trim()) next.email = "Email address is required.";
    else if (!isValidEmail(values.email)) next.email = "Enter a valid email address.";
    if (!values.phone.trim()) next.phone = "Phone number is required.";
    if (!values.interest.trim()) next.interest = "This field is required.";
    return next;
  }, [values]);

  const showError = (key: keyof FormValues) =>
    Boolean(errors[key] && (submittedOnce || touched[key]));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmittedOnce(true);
    if (Object.keys(errors).length > 0) return;
    console.log(values);
  }

  const id = (name: string) => (idPrefix ? `${idPrefix}${name}` : name);

  return (
    <div
      {...(wrapperId ? { id: wrapperId } : {})}
      className="w-full max-w-[520px] rounded-xl bg-white px-8 pb-8 pt-7 shadow-[0_10px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
    >
      <div>
        <h2 className="text-[18px] font-semibold leading-6 text-zinc-900">
          Book Free Consultation
        </h2>
        <p className="mt-1 text-[12px] leading-5 text-zinc-500">
          Take the first step toward feeling like yourself again
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label htmlFor={id("fullName")} className="block text-[11px] font-medium text-zinc-700">
            Full Name
          </label>
          <input
            id={id("fullName")}
            name="fullName"
            type="text"
            placeholder="Enter your name"
            value={values.fullName}
            onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
            aria-invalid={showError("fullName")}
            aria-describedby={showError("fullName") ? id("fullName-error") : undefined}
            className="mt-2 h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-[12px] text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/20"
          />
          {showError("fullName") && (
            <p id={id("fullName-error")} className="mt-1 text-[11px] text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={id("email")} className="block text-[11px] font-medium text-zinc-700">
            Email Address
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            placeholder="your@email.com"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            aria-invalid={showError("email")}
            aria-describedby={showError("email") ? id("email-error") : undefined}
            className="mt-2 h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-[12px] text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/20"
          />
          {showError("email") && (
            <p id={id("email-error")} className="mt-1 text-[11px] text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={id("phone")} className="block text-[11px] font-medium text-zinc-700">
            Phone Number
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={values.phone}
            onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            aria-invalid={showError("phone")}
            aria-describedby={showError("phone") ? id("phone-error") : undefined}
            className="mt-2 h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-[12px] text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/20"
          />
          {showError("phone") && (
            <p id={id("phone-error")} className="mt-1 text-[11px] text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={id("interest")} className="block text-[11px] font-medium text-zinc-700">
            What are you interested in?
          </label>
          <input
            id={id("interest")}
            name="interest"
            type="text"
            placeholder="e.g., Tummy Tuck, Mommy Makeover, etc."
            value={values.interest}
            onChange={(e) => setValues((v) => ({ ...v, interest: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, interest: true }))}
            aria-invalid={showError("interest")}
            aria-describedby={showError("interest") ? id("interest-error") : undefined}
            className="mt-2 h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-[12px] text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/20"
          />
          {showError("interest") && (
            <p id={id("interest-error")} className="mt-1 text-[11px] text-red-600">
              {errors.interest}
            </p>
          )}
        </div>

        <div className="pt-1">
          <button
            type="submit"
            className="h-10 w-full rounded-md bg-black text-[12px] font-medium text-white shadow-sm transition hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
          >
            Book Free Consultation
          </button>

          <button
            type="button"
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-md border border-zinc-200 bg-[#e8e6de] text-[12px] font-medium text-zinc-700 transition hover:bg-[#e3e1d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
            onClick={() => console.log("Call 1-800-222-3456")}
          >
            <PhoneIcon className="h-4 w-4 text-zinc-700" />
            Call 1-800-222-3456
          </button>

          <p className="mt-4 text-center text-[10px] leading-4 text-zinc-400">
            Limited consultation spots available each month
          </p>
        </div>
      </form>
    </div>
  );
}

const defaultHero: ProcedureData["hero"] = {
  title: "Restore Your Confidence After Pregnancy or Weight Loss",
  body:
    "Whether motherhood changed your body or you've lost significant weight, Dr. Daniel Lee specializes in helping you feel like yourself again with expert surgical care.",
  bgImage: "/assets/images/hero-bg.png",
  logo: "/assets/images/logo.png",
};

const defaultWhyChoose: ProcedureData["whyChoose"] = {
  title: "Why Patients Choose New Life for Tummy Tuck",
  subtitle: "Our practice has a tranquil and private setting with exceptional customer service",
  image: "/assets/images/dr-lee.webp",
  badgeTop: "BOARD-CERTIFIED SURGEON",
  badgeName: "Dr. Daniel Lee",
  items: [
    { title: "Board-Certified Surgical Expertise", body: "Dr. Lee is US board-certified with years of experience performing tummy tucks. His artistic approach delivers natural-looking, beautiful results." },
    { title: "Advanced Technology for Minimal Scarring", body: "We use the latest surgical techniques to minimize scarring and optimize healing." },
    { title: "Fully Accredited Surgery Center", body: "Our state-of-the-art facility meets the highest safety and quality standards." },
    { title: "Holistic Pre & Post-Op Care", body: "From hormone optimization to better recovery to nutrition guidance, we prepare your whole body for surgery - not just the procedure itself." },
    { title: "Same-Day Surgery, Quick Recovery", body: "Most patients go home the same day and return to light work within a week." },
  ],
};

const defaultGallery: ProcedureData["gallery"] = {
  title: "Before & After Gallery",
  images: ["/assets/images/before-after-1.png", "/assets/images/before-after-2.png", "/assets/images/before-after-3.png"],
};

const defaultReadyCta: ProcedureData["readyCta"] = {
  title: "Ready to Get Started?",
  body: "You don't have to keep living with loose skin or separated muscles. Schedule a private consultation with Dr. Lee to explore whether tummy tuck is right for you.",
  note: "Limited consultation spots available each month",
  buttonText: "Book Free Consultation",
  phoneText: "Or call: (830) 515-1933",
};

const defaultRightForYou: ProcedureData["rightForYou"] = {
  title: "Is Tummy Tuck Right for You?",
  intro: "Tummy tuck surgery is deeply personal. While every patient is unique, here are signs you might be a good candidate:",
  bullets: [
    "You're in good overall health",
    "You've finished having children (if you plan to have more)",
    "You don't smoke (or are willing to quit)",
    "You have realistic expectations about results",
  ],
  outro: "Not sure? A consultation with Dr. Lee is the best way to know for certain. He'll examine your abdomen, discuss your goals, and recommend the right approach.",
};

const defaultWhatToExpect: ProcedureData["whatToExpect"] = {
  title: "What to Expect",
  steps: [
    { label: "01", title: "Personal Consultation", body: "Meet with Dr. Lee to discuss your goals, examine your abdomen, and create your personalized surgical plan." },
    { label: "02", title: "Pre-Surgery Preparation", body: "Receive clear instructions on medications, lifestyle adjustments, and arranging help for recovery." },
    { label: "03", title: "Procedure Day", body: "Your tummy tuck is performed in our accredited surgical facility. Surgery takes about 4 hours, and most patients go home the same afternoon." },
    { label: "04", title: "First Week Recovery", body: "You can shower after your first follow-up. Most patients return to light work within a week. No lifting over 5 pounds for 2 weeks." },
    { label: "05", title: "Ongoing Follow-Up", body: "Dr. Lee monitors your healing through scheduled visits. Swelling gradually decreases and results continue improving over months." },
  ],
};

const defaultTestimonials: ProcedureData["testimonials"] = {
  title: "Patient Testimonials",
  ratingLine: "4.9 stars - based on 72 reviews",
  quotes: [
    { text: "Dr. Lee and his team provide unparalleled care.", author: "A.L. - Breast Augmentation Patient" },
    { text: "My confidence is back.", author: "K.M. - Tummy Tuck Patient" },
    { text: "Worth it from day one.", author: "S.R. - Mommy Makeover Patient" },
    { text: "Professional, calm, and very skilled.", author: "J.T. - Body Contouring Patient" },
  ],
};

const defaultFaq: ProcedureData["faq"] = {
  title: "Frequently Asked Questions",
  items: [
    { question: "How much does a tummy tuck cost?", answer: "Cost varies based on your specific plan and needs. During your consultation, Dr. Lee will provide a personalized quote." },
    { question: "Will I have visible scars?", answer: "Scars are placed as discreetly as possible and typically fade over time. Dr. Lee uses techniques to minimize their appearance." },
    { question: "What if I want to have more children?", answer: "It's generally recommended to wait until after you're done having children, as future pregnancy can affect results." },
    { question: "Will it hurt? How bad is the pain?", answer: "Discomfort is managed with medication. Most patients describe it as manageable and say it improves within the first week." },
    { question: "When can I pick up my kids?", answer: "You'll need to avoid heavy lifting for several weeks. Dr. Lee will give you a clear timeline based on your recovery." },
    { question: "Can I combine tummy tuck with other procedures?", answer: "Combination procedures are common. Suitability depends on your health and goals—we'll discuss options at your consultation." },
    { question: "When will I see my final results?", answer: "Initial results are visible once swelling goes down. Final contour may take several months as swelling continues to resolve." },
    { question: "How long do results last?", answer: "Results can be long-lasting with a stable weight and healthy lifestyle. We'll share ways to maintain your outcome." },
  ],
};

type ProcedurePageStandardProps = {
  data?: ProcedureData;
  injectedSection?: React.ReactNode;
  injectedSectionPosition?: "afterWhyChoose";
};

export default function ProcedurePageStandard({
  data,
  injectedSection,
  injectedSectionPosition,
}: ProcedurePageStandardProps = {}) {
  const hero = data?.hero ?? defaultHero;
  const whyChoose = data?.whyChoose ?? defaultWhyChoose;
  const gallery = data?.gallery ?? defaultGallery;
  const readyCta = data?.readyCta ?? defaultReadyCta;
  const rightForYou = data?.rightForYou ?? defaultRightForYou;
  const whatToExpect = data?.whatToExpect ?? defaultWhatToExpect;
  const testimonials = data?.testimonials ?? defaultTestimonials;
  const faq = data?.faq ?? defaultFaq;
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoModalOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onEsc);
    };
  }, [videoModalOpen]);

  return (
    <>
      <div className="relative min-h-screen">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:center_right] bg-no-repeat"
          style={{ backgroundImage: `url('${hero.bgImage}')` }}
        />
        {/* Gradient overlay: lighter on mobile, current on md+ */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat md:hidden"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(230, 227, 217, 0.98) 0%, rgba(230, 227, 217, 0.95) 52%, rgba(230, 227, 217, 0.90) 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden bg-cover bg-no-repeat md:block"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(230, 227, 217, 0.1) 0%, rgba(230, 227, 217, 0.1) 52%, rgba(230, 227, 217, 0.1) 100%)",
          }}
        />
        <main className="relative mx-auto flex min-h-screen w-full max-w-[1200px] items-center px-6 py-14 sm:px-10 sm:py-16 lg:items-start lg:px-12 lg:py-20">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <section className="flex flex-col">
              <div className="mb-14 pt-2">
                <Image
                  src={hero.logo}
                  alt="New Life"
                  width={150}
                  height={42}
                  priority
                  className="h-auto w-[150px]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center pt-10 lg:pt-0">
                <h1 className="max-w-[560px] text-5xl font-normal leading-[1.05] tracking-tight text-zinc-950 md:text-[56px]">
                  {hero.title}
                </h1>
                <p className="mt-6 max-w-[520px] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
                  {hero.body}
                </p>
              </div>
            </section>

            <section className="flex items-center justify-center pt-2 lg:justify-end lg:pt-2">
              <ConsultationForm wrapperId="consultation-form" />
            </section>
          </div>
        </main>
      </div>

      <section className="bg-[#f4f1ea] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="text-center">
            <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
              {whyChoose.title}
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-zinc-500 sm:text-[14px]">
              {whyChoose.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[520px]">
                <div className="overflow-hidden rounded-2xl shadow-[0_14px_35px_rgba(0,0,0,0.24)]">
                  <Image
                    src={whyChoose.image}
                    alt={whyChoose.badgeName}
                    width={700}
                    height={640}
                    className="h-auto w-full object-cover"
                  />
                </div>

                <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-white/90 px-6 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-sm">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500">
                    {whyChoose.badgeTop}
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-zinc-900">
                    {whyChoose.badgeName}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="space-y-3.5 sm:space-y-4">
                {whyChoose.items.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-lg bg-[#e7e0d0] px-5 py-4 shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
                  >
                    <div className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full border border-zinc-500/30 bg-transparent text-zinc-700">
                      <span className="text-lg leading-none">★</span>
                    </div>
                    <div>
                      <h3 className="text-[13px] font-semibold text-zinc-900 sm:text-[14px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12px] leading-relaxed text-zinc-700">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {injectedSectionPosition === "afterWhyChoose" && injectedSection ? injectedSection : null}

      <section className="bg-[#e7e2d6] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="text-center">
            <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
              {gallery.title}
            </h2>
          </div>

          {gallery.images.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-10">
              {gallery.images.map((src, index) => {
                const hasError = imageError[src];

                return (
                  <div
                    key={src}
                    className="relative flex h-[260px] items-stretch rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
                  >
                    {hasError ? (
                      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#f5f2ea] text-[13px] text-zinc-500">
                        Image coming soon
                      </div>
                    ) : (
                      <div
                        className="h-full w-full rounded-2xl bg-cover bg-center"
                        style={{ backgroundImage: `url(${src})` }}
                      >
                        <Image
                          src={src}
                          alt={`Before and After ${index + 1}`}
                          fill
                          className="rounded-2xl object-cover"
                          sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                          onError={() =>
                            setImageError((prev) => ({ ...prev, [src]: true }))
                          }
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
<section className="bg-[#faf9f6] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[950px] px-6 sm:px-10 lg:px-12">
          <div className="text-center">
            <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
              {readyCta.title}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-zinc-700 sm:text-[15px]">
              {readyCta.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#consultation-form"
                className="inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-[14px] font-medium text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById("consultation-form");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                {readyCta.buttonText}
              </a>
              <span className="text-[14px] text-zinc-700">
                {(() => {
                  const phoneMatch = readyCta.phoneText.match(/\(\d{3}\)\s*\d{3}-\d{4}/);
                  if (!phoneMatch) return readyCta.phoneText;
                  const num = phoneMatch[0];
                  const prefix = readyCta.phoneText.replace(num, "").trim();
                  return (
                    <>
                      {prefix}{" "}
                      <a href={`tel:+1${num.replace(/\D/g, "")}`} className="font-medium text-zinc-900 hover:underline">
                        {num}
                      </a>
                    </>
                  );
                })()}
              </span>
            </div>
            {readyCta.note && (
              <p className="mt-4 text-center text-[12px] text-zinc-500">
                {readyCta.note}
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="bg-[#f4f1ea] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="flex justify-center lg:justify-start">
              <div className="w-full max-w-[520px]">
                <div className="overflow-hidden rounded-2xl shadow-[0_14px_35px_rgba(0,0,0,0.12)] lg:max-h-[600px]">
                  <Image
                    src="/assets/images/tummy-candidate.webp"
                    alt=""
                    width={520}
                    height={640}
                    className="h-auto w-full object-cover lg:max-h-[600px]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
                {rightForYou.title}
              </h2>

              <div className="mt-6 rounded-2xl bg-white px-8 py-7 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p className="text-[14px] leading-relaxed text-zinc-700">
                  {rightForYou.intro}
                </p>

                {rightForYou.bullets.length > 0 && (
                  <ul className="mt-6 space-y-4">
                    {rightForYou.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <div className="mt-0.5 flex-shrink-0">
                          <CheckIcon className="h-5 w-5 text-zinc-900" />
                        </div>
                        <span className="text-[14px] leading-relaxed text-zinc-700">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="my-6 h-px bg-zinc-200" />

                <p className="text-[14px] leading-relaxed text-zinc-700">
                  {rightForYou.outro}
                </p>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById("consultation-form");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className="mt-6 h-12 w-full rounded-md bg-black text-[14px] font-medium text-white shadow-sm transition hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="mb-10 lg:mb-12">
            <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
              {whatToExpect.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
            {whatToExpect.steps.length > 0 && (
              <div className="space-y-4">
                {whatToExpect.steps.map((step) => (
                  <div
                    key={step.label}
                    className="flex gap-4 rounded-lg bg-[#f5f3ef] px-5 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-black text-[13px] font-bold text-white">
                      {step.label}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[15px] font-semibold text-zinc-900">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-700">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex h-full justify-center lg:justify-end">
              <div className="relative h-full w-full max-w-[520px]">
                <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-[0_14px_35px_rgba(0,0,0,0.12)]">
                  <Image
                    src="/assets/images/facility.jpg"
                    alt="Accredited Surgical Facility"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 520px, 100vw"
                  />
                </div>

                <div className="absolute bottom-6 left-6 rounded-lg bg-white/90 px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-sm">
                  <p className="text-[10px] font-medium tracking-[0.12em] text-zinc-500">
                    STATE-OF-THE-ART
                  </p>
                  <p className="mt-1 text-[14px] font-bold text-zinc-900">
                    Accredited Surgical Facility
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1ea] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="text-center">
            <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
              {testimonials.title}
            </h2>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4].map((i) => (
                  <FilledStarIcon key={i} className="h-5 w-5 text-black" />
                ))}
                <StarPartialIcon fraction={0.9} className="h-5 w-5 text-black" />
              </div>
              <span className="text-[14px] text-zinc-600">
                {testimonials.ratingLine}
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="group relative block h-[260px] w-full overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.12)] bg-cover bg-center bg-no-repeat p-0 text-left"
              style={{ backgroundImage: "url('/assets/images/testimonial-poster.png')" }}
              aria-label="Play video testimonial"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/30">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-1 h-8 w-8 text-zinc-900"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>

            {testimonials.quotes.length > 0 && (
              <div className="flex flex-col">
                <div className="flex-1 overflow-hidden rounded-2xl bg-white px-8 py-7 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4].map((i) => (
                      <FilledStarIcon key={i} className="h-5 w-5 text-black" />
                    ))}
                    <StarPartialIcon fraction={0.9} className="h-5 w-5 text-black" />
                  </div>
                  <p className="mt-4 text-[20px] font-semibold leading-snug text-zinc-900 sm:text-[22px]">
                    &quot;{testimonials.quotes[testimonialIndex % testimonials.quotes.length]?.text}&quot;
                  </p>
                  <p className="mt-2 text-[13px] italic text-zinc-600">
                    — {testimonials.quotes[testimonialIndex % testimonials.quotes.length]?.author}
                  </p>
                </div>

                <div className="mt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIndex((i) =>
                        i === 0 ? testimonials.quotes.length - 1 : i - 1
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                    aria-label="Previous testimonial"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIndex((i) =>
                        i === testimonials.quotes.length - 1 ? 0 : i + 1
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                    aria-label="Next testimonial"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              onClick={() => {
                const el = document.getElementById("consultation-form");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="h-12 rounded-full bg-black px-10 text-[14px] font-medium text-white shadow-sm transition hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-center text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
            {faq.title}
          </h2>

          {faq.items.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {faq.items.map((item, index) => {
                const isOpen = faqOpenIndex === index;
                return (
                  <div key={index} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setFaqOpenIndex(isOpen ? null : index)}
                      className="flex min-h-[72px] w-full items-center justify-between gap-3 rounded-xl bg-[#f5f3ef] px-5 py-4 text-left text-[15px] font-normal text-zinc-900 transition hover:bg-[#ebe8e2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                    >
                      <span className="flex-1 text-left">{item.question}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`h-5 w-5 flex-shrink-0 text-zinc-700 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    <div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      className="grid transition-[grid-template-rows] duration-200 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="rounded-b-xl bg-[#f5f3ef] px-5 pb-4 pt-1">
                          <p className="text-[13px] leading-relaxed text-zinc-700">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#f4f1ea] py-24 sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 lg:items-center">
            <div>
              <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
                Schedule Your Free Consultation
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-zinc-800">
                Don&apos;t wait to feel confident in your body again.
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-zinc-700">
                Dr. Lee has limited consultation availability each month. Book your spot today to take the first step toward the abdomen you&apos;ve been wanting.
              </p>

              <div className="mt-8 rounded-xl bg-white px-5 py-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                <div className="flex flex-col gap-y-4">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-zinc-100">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-zinc-600">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-900">
                        New Life Cosmetic Surgery &amp; Medspa
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-700">
                        117 Waterview Pkwy, Boerne, TX 78006
                      </p>
                      <p className="mt-1 text-[12px] text-zinc-500">
                        Serving San Antonio &amp; surrounding areas
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 border-t border-zinc-100 pt-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-zinc-100">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-zinc-600">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-900">
                        Hours
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-700">
                        Monday–Friday: 9AM–5PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <ConsultationForm idPrefix="cta-" />
            </div>
          </div>
        </div>
      </section>

      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={(e) => e.target === e.currentTarget && setVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Video testimonial"
        >
          <button
            type="button"
            onClick={() => setVideoModalOpen(false)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full overflow-hidden rounded-lg bg-black" style={{ aspectRatio: "16/9" }}>
              <video
                key="testimonial-video"
                src="/assets/videos/testimonial-1.mp4"
                controls
                autoPlay
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      
    </>
  );
}
