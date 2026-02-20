export type ProcedureData = {
  template: "standard" | "catchall";
  pageTitle?: string;
  hero: {
    title: string;
    body: string;
    bgImage: string;
    logo: string;
  };
  whyChoose: {
    title: string;
    subtitle: string;
    image: string;
    badgeTop: string;
    badgeName: string;
    items: { title: string; body: string }[];
  };
  gallery: { title: string; images: string[] };
  readyCta: { title: string; body: string; note: string; buttonText: string; phoneText: string };
  rightForYou: { title: string; intro: string; bullets: string[]; outro: string };
  whatToExpect: { title: string; steps: { label: string; title: string; body: string }[] };
  testimonials: { title: string; ratingLine: string; quotes: { text: string; author: string }[] };
  faq: { title: string; items: { question: string; answer: string }[] };
};

const defaultHeroPaths = {
  bgImage: "/assets/images/hero-bg.png",
  logo: "/assets/images/logo.png",
};

function slugToTitle(slug: string): string {
  const special: Record<string, string> = {
    "co2-laser-resurfacing": "CO2 Laser Resurfacing",
  };
  if (special[slug]) return special[slug];
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

const placeholderHero = (
  title: string,
  body: string
): ProcedureData["hero"] => ({
  title,
  body,
  ...defaultHeroPaths,
});

const placeholderWhyChoose = (
  slug: string
): ProcedureData["whyChoose"] => ({
  title: `Why Patients Choose New Life for ${slugToTitle(slug)}`,
  subtitle: "Placeholder subtitle.",
  image: "/assets/images/dr-lee.webp",
  badgeTop: "BOARD-CERTIFIED SURGEON",
  badgeName: "Dr. Daniel Lee",
  items: Array.from({ length: 5 }, (_, i) => ({
    title: `Placeholder feature title ${i + 1}`,
    body: "Placeholder copy.",
  })),
});

const placeholderSections: Pick<
  ProcedureData,
  "gallery" | "readyCta" | "rightForYou" | "whatToExpect" | "testimonials" | "faq"
> = {
  gallery: { title: "Before & After Gallery", images: [] },
  readyCta: {
    title: "Ready to Get Started?",
    body: "Placeholder.",
    note: "Placeholder.",
    buttonText: "Book Free Consultation",
    phoneText: "Or call: (830) 515-1933",
  },
  rightForYou: {
    title: "Placeholder",
    intro: "Placeholder.",
    bullets: [],
    outro: "Placeholder.",
  },
  whatToExpect: { title: "What to Expect", steps: [] },
  testimonials: { title: "Patient Testimonials", ratingLine: "Placeholder.", quotes: [] },
  faq: { title: "Frequently Asked Questions", items: [] },
};

const tummyTuckWhyChoose: ProcedureData["whyChoose"] = {
  title: "Why Patients Choose New Life for Tummy Tuck",
  subtitle: "Our practice has a tranquil and private setting with exceptional customer service",
  image: "/assets/images/dr-lee.webp",
  badgeTop: "BOARD-CERTIFIED SURGEON",
  badgeName: "Dr. Daniel Lee",
  items: [
    {
      title: "Board-Certified Surgical Expertise",
      body: "Dr. Lee is US board-certified with years of experience performing tummy tucks. His artistic approach delivers natural-looking, beautiful results.",
    },
    {
      title: "Advanced Technology for Minimal Scarring",
      body: "We use the latest surgical techniques to minimize scarring and optimize healing.",
    },
    {
      title: "Fully Accredited Surgery Center",
      body: "Our state-of-the-art facility meets the highest safety and quality standards.",
    },
    {
      title: "Holistic Pre & Post-Op Care",
      body: "From hormone optimization to better recovery to nutrition guidance, we prepare your whole body for surgery - not just the procedure itself.",
    },
    {
      title: "Same-Day Surgery, Quick Recovery",
      body: "Most patients go home the same day and return to light work within a week.",
    },
  ],
};

export const procedures: Record<string, ProcedureData> = {
  "tummy-tuck": {
    template: "standard",
    hero: placeholderHero(
      "Restore Your Confidence After Pregnancy or Weight Loss",
      "Whether motherhood changed your body or you've lost significant weight, Dr. Daniel Lee specializes in helping you feel like yourself again with expert surgical care."
    ),
    whyChoose: tummyTuckWhyChoose,
    ...placeholderSections,
  },
  "breast-augmentation": {
    template: "standard",
    hero: {
      title: "Board-Certified Breast Augmentation for the Size and Shape You Want",
      body: "Dr. Daniel Lee is a US board-certified cosmetic surgeon with years of experience creating natural, beautiful results. Whether you want more volume, better symmetry, or enhanced shape - we're here to help.",
      ...defaultHeroPaths,
    },
    whyChoose: {
      title: "Why Patients Choose New Life for Breast Augmentation",
      subtitle: "Placeholder subtitle.",
      image: "/assets/images/dr-lee.webp",
      badgeTop: "BOARD-CERTIFIED SURGEON",
      badgeName: "Dr. Daniel Lee",
      items: [
        { title: "Board-Certified Surgical Expertise", body: "Dr. Lee is US board-certified with years of experience. His artistic approach delivers natural-looking, proportionate results tailored to your body." },
        { title: "3D Crisalix Imaging Technology", body: "Visualize your results before surgery! Our advanced imaging lets you preview different implant sizes and shapes to choose what's right for you." },
        { title: "Customized Implant Selection", body: "Choose from saline, silicone, or gummy bear implants in various profiles (low, moderate, high) to achieve your ideal look." },
        { title: "Quick Recovery, Same-Day Surgery", body: "Most patients go home the same day and return to light work within a week." },
      ],
    },
    gallery: { title: "Before & After Gallery", images: [] },
    readyCta: {
      title: "Ready to Get Started?",
      body: "You deserve to feel confident and comfortable in your body. Schedule a private consultation with Dr. Lee to explore whether breast augmentation is right for you.",
      note: "Limited consultation spots available each month.",
      buttonText: "Book Free Consultation",
      phoneText: "Or call: (830) 515-5193",
    },
    rightForYou: {
      title: "Is Breast Augmentation Right for You?",
      intro: "Breast augmentation is a personal decision. While every patient is unique, here are signs you might be a good candidate:",
      bullets: [
        "You're in good overall health",
        "You've finished having children (if you plan to have more)",
        "You don't smoke (or are willing to quit)",
        "You have realistic expectations about results",
      ],
      outro: "Not sure? A consultation with Dr. Lee is the best way to know for certain.",
    },
    whatToExpect: {
      title: "What to Expect",
      steps: [
        { label: "01", title: "Personal Consultation with 3D Imaging", body: "Meet with Dr. Lee to discuss your goals. Use our Crisalix 3D imaging to preview different implant sizes and find your perfect fit." },
        { label: "02", title: "Procedure Day", body: "Your breast augmentation is performed in our accredited surgical facility. Surgery takes about 1 hour, and most patients go home the same afternoon." },
        { label: "03", title: "First Week Recovery", body: "You can shower after your first follow-up. Most patients return to light work within a week. No lifting over 5 pounds for the first week." },
        { label: "04", title: "Ongoing Follow-Up", body: "Dr. Lee monitors your healing through scheduled visits. You'll wear a supportive compression bra for the first few weeks as you heal." },
      ],
    },
    testimonials: {
      title: "Patient Testimonials",
      ratingLine: "⭐⭐⭐⭐⭐ 5.0 stars - based on 72 reviews",
      quotes: [
        { text: "Went in for a consultation with Dr. Lee for breast augmentation, he was able to answer every single question I had and made me feel comfortable. I can't wait to get my surgery, I know I'll be in great hands!", author: "A.L." },
        { text: "Dr. Lee and his team provide unparalleled care.", author: "A.L." },
        { text: "His practice is professional and all encompassing.", author: "Flo H." },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        { question: "How much does breast augmentation cost?", answer: "Cost varies based on implant type, size, and whether you combine with other procedures. Dr. Lee will provide a detailed quote during your consultation." },
        { question: "Will I experience pain after surgery?", answer: "It's normal to experience some discomfort, but we provide pain management to keep you comfortable during recovery." },
        { question: "Can I still breastfeed after breast augmentation?", answer: "Yes, breastfeeding is still possible. However, we recommend waiting until you're finished having children as pregnancy can affect results." },
        { question: "What's the difference between saline and silicone implants?", answer: "Saline implants are filled with salt water and can be adjusted during surgery. Silicone implants are pre-filled and more closely mimic natural breast tissue feel." },
        { question: "How do I choose the right implant size and shape?", answer: "During your consultation, you'll use our Crisalix 3D imaging to preview different sizes and profiles to find what looks best on your body." },
      ],
    },
  },
  liposuction: {
    template: "standard",
    hero: placeholderHero("Liposuction", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("liposuction"),
    ...placeholderSections,
  },
  "mommy-makeover": {
    template: "standard",
    hero: placeholderHero("Mommy Makeover", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("mommy-makeover"),
    ...placeholderSections,
  },
  "breast-lift": {
    template: "standard",
    hero: placeholderHero("Breast Lift", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("breast-lift"),
    ...placeholderSections,
  },
  "breast-reduction": {
    template: "standard",
    hero: placeholderHero("Breast Reduction", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("breast-reduction"),
    ...placeholderSections,
  },
  surgery: {
    template: "catchall",
    hero: placeholderHero("Surgery", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("surgery"),
    ...placeholderSections,
  },
  "massive-weight-loss-surgery": {
    template: "catchall",
    hero: placeholderHero("Massive Weight Loss Surgery", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("massive-weight-loss-surgery"),
    ...placeholderSections,
  },
  "weight-loss-program": {
    template: "catchall",
    hero: placeholderHero("Weight Loss Program", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("weight-loss-program"),
    ...placeholderSections,
  },
  medspa: {
    template: "catchall",
    hero: placeholderHero("Medspa", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("medspa"),
    ...placeholderSections,
  },
  "dermal-fillers": {
    template: "catchall",
    hero: placeholderHero("Dermal Fillers", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("dermal-fillers"),
    ...placeholderSections,
  },
  "co2-laser-resurfacing": {
    template: "catchall",
    hero: placeholderHero("CO2 Laser Resurfacing", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("co2-laser-resurfacing"),
    ...placeholderSections,
  },
  "wrinkle-relaxers": {
    template: "catchall",
    hero: placeholderHero("Wrinkle Relaxers", "Placeholder copy for this procedure."),
    whyChoose: placeholderWhyChoose("wrinkle-relaxers"),
    ...placeholderSections,
  },
};
