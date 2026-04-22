const STARTER_PROMPT =
  "Build a premium creative agency website in black, gold, and deep red with hero, services, projects, process, testimonials, and contact sections.";

const SECTION_LIBRARY = [
  "hero",
  "about",
  "services",
  "features",
  "programs",
  "menu",
  "rooms",
  "ministries",
  "gallery",
  "team",
  "products",
  "projects",
  "testimonials",
  "pricing",
  "faq",
  "contact",
  "blog",
  "events",
  "stats",
  "process",
];

const DEFAULT_SECTIONS = {
  portfolio: ["hero", "about", "projects", "services", "testimonials", "contact"],
  landing: ["hero", "features", "services", "testimonials", "pricing", "faq", "contact"],
  business: ["hero", "features", "services", "stats", "pricing", "faq", "contact"],
  login: ["hero", "features", "faq", "contact"],
  universal: ["hero", "about", "features", "gallery", "testimonials", "faq", "contact"],
};

const THEME_PRESETS = {
  dark: {
    pageBg: "#080808",
    pageBgEnd: "#040404",
    surface: "#121212",
    surfaceAlt: "#181818",
    textMain: "#f7f2e8",
    textSoft: "#cabda5",
    accent: "#d4af37",
    accentStrong: "#f2d57d",
    accentAlt: "#d0463b",
    accentGlow: "rgba(212, 175, 55, 0.24)",
    accentAltGlow: "rgba(208, 70, 59, 0.14)",
    border: "rgba(212, 175, 55, 0.12)",
    shadow: "rgba(0, 0, 0, 0.34)",
  },
  light: {
    pageBg: "#f8f3eb",
    pageBgEnd: "#fffdfa",
    surface: "#fffaf4",
    surfaceAlt: "#fff2e8",
    textMain: "#1b1816",
    textSoft: "#665c53",
    accent: "#ce9831",
    accentStrong: "#b47424",
    accentAlt: "#c9483d",
    accentGlow: "rgba(206, 152, 49, 0.16)",
    accentAltGlow: "rgba(201, 72, 61, 0.08)",
    border: "rgba(34, 26, 18, 0.08)",
    shadow: "rgba(88, 52, 22, 0.1)",
  },
  sunset: {
    pageBg: "#201015",
    pageBgEnd: "#0f0a14",
    surface: "#2f171c",
    surfaceAlt: "#431b21",
    textMain: "#fff0ea",
    textSoft: "#e5bdb3",
    accent: "#f6a24f",
    accentStrong: "#ea5a46",
    accentAlt: "#ffd166",
    accentGlow: "rgba(246, 162, 79, 0.2)",
    accentAltGlow: "rgba(234, 90, 70, 0.14)",
    border: "rgba(255, 255, 255, 0.09)",
    shadow: "rgba(0, 0, 0, 0.3)",
  },
  ocean: {
    pageBg: "#091520",
    pageBgEnd: "#061018",
    surface: "#0f2231",
    surfaceAlt: "#173447",
    textMain: "#eef8ff",
    textSoft: "#b3d0dc",
    accent: "#2fd0c5",
    accentStrong: "#1d9be3",
    accentAlt: "#f4d35e",
    accentGlow: "rgba(47, 208, 197, 0.18)",
    accentAltGlow: "rgba(29, 155, 227, 0.12)",
    border: "rgba(255, 255, 255, 0.08)",
    shadow: "rgba(0, 0, 0, 0.3)",
  },
};

const SUBJECT_PROFILES = [
  { key: "restaurant", label: "restaurant brand", brand: "Saffron Table", subject: "a dining experience" },
  { key: "cafe", label: "cafe brand", brand: "North Roast", subject: "a cafe launch" },
  { key: "school", label: "education brand", brand: "Northfield Academy", subject: "an education platform" },
  { key: "church", label: "faith community", brand: "Grace Harbour", subject: "a church presence" },
  { key: "clinic", label: "healthcare service", brand: "VitalCare Clinic", subject: "a healthcare service" },
  { key: "hospital", label: "healthcare service", brand: "Redstone Medical", subject: "a healthcare service" },
  { key: "hotel", label: "hospitality brand", brand: "Ember Hotel", subject: "a hospitality experience" },
  { key: "ecommerce", label: "online store", brand: "Crimson Cart", subject: "an ecommerce launch" },
  { key: "store", label: "online store", brand: "Crimson Cart", subject: "an online store" },
  { key: "shop", label: "online store", brand: "Crimson Cart", subject: "an online shop" },
  { key: "portfolio", label: "personal brand", brand: "Benito Studio", subject: "a personal brand" },
  { key: "agency", label: "creative agency", brand: "Signal Foundry", subject: "an agency launch" },
  { key: "dashboard", label: "software product", brand: "ControlDeck", subject: "a software workspace" },
  { key: "app", label: "software product", brand: "ControlDeck", subject: "a product interface" },
  { key: "blog", label: "editorial platform", brand: "Signal Notes", subject: "a publishing platform" },
  { key: "event", label: "event brand", brand: "Ember Events", subject: "an event launch" },
];

const FONT_PRESETS = {
  modern: {
    display: "\"Space Grotesk\", sans-serif",
    body: "\"Sora\", sans-serif",
  },
  editorial: {
    display: "\"Playfair Display\", serif",
    body: "\"DM Sans\", sans-serif",
  },
  geometric: {
    display: "\"Outfit\", sans-serif",
    body: "\"Outfit\", sans-serif",
  },
  friendly: {
    display: "\"Manrope\", sans-serif",
    body: "\"Manrope\", sans-serif",
  },
};

const SECTION_DEFINITIONS = {
  hero: {
    title: "Hero",
    renderType: "hero",
    aliases: ["hero", "banner", "intro", "opening"],
  },
  about: {
    title: "About",
    renderType: "grid",
    aliases: ["about", "story", "mission", "overview"],
  },
  services: {
    title: "Services",
    renderType: "grid",
    aliases: ["services", "service", "offerings", "solutions"],
  },
  features: {
    title: "Features",
    renderType: "grid",
    aliases: ["features", "feature", "benefits", "highlights", "capabilities"],
  },
  programs: {
    title: "Programs",
    renderType: "grid",
    aliases: ["programs", "program", "courses", "curriculum", "classes"],
  },
  menu: {
    title: "Menu",
    renderType: "grid",
    aliases: ["menu", "dishes", "meals", "specials"],
  },
  rooms: {
    title: "Rooms",
    renderType: "grid",
    aliases: ["rooms", "room", "suites", "suite", "accommodation", "stays"],
  },
  ministries: {
    title: "Ministries",
    renderType: "grid",
    aliases: ["ministries", "ministry", "sermons", "worship", "fellowship"],
  },
  gallery: {
    title: "Gallery",
    renderType: "gallery",
    aliases: ["gallery", "photos", "showcase", "lookbook"],
  },
  team: {
    title: "Team",
    renderType: "grid",
    aliases: ["team", "staff", "faculty", "leaders", "crew"],
  },
  products: {
    title: "Products",
    renderType: "grid",
    aliases: ["products", "product", "catalog", "shop", "collection"],
  },
  projects: {
    title: "Projects",
    renderType: "grid",
    aliases: ["projects", "project", "portfolio", "case studies", "work"],
  },
  testimonials: {
    title: "Testimonials",
    renderType: "quotes",
    aliases: ["testimonials", "testimonial", "reviews", "review"],
  },
  pricing: {
    title: "Pricing",
    renderType: "pricing",
    aliases: ["pricing", "prices", "plans", "packages"],
  },
  faq: {
    title: "FAQ",
    renderType: "faq",
    aliases: ["faq", "faqs", "questions", "question"],
  },
  contact: {
    title: "Contact",
    renderType: "contact",
    aliases: ["contact", "booking", "reservation", "inquiry", "enquiry", "apply"],
  },
  blog: {
    title: "Journal",
    renderType: "grid",
    aliases: ["blog", "articles", "article", "journal", "news"],
  },
  events: {
    title: "Events",
    renderType: "grid",
    aliases: ["events", "event", "schedule", "calendar"],
  },
  stats: {
    title: "Impact",
    renderType: "metrics",
    aliases: ["stats", "numbers", "metrics", "impact", "results"],
  },
  process: {
    title: "Process",
    renderType: "grid",
    aliases: ["process", "workflow", "how it works", "steps"],
  },
};

const PROFILE_SECTION_DEFAULTS = {
  restaurant: ["hero", "about", "menu", "gallery", "testimonials", "contact"],
  cafe: ["hero", "about", "menu", "gallery", "contact"],
  school: ["hero", "about", "programs", "team", "testimonials", "faq", "contact"],
  church: ["hero", "about", "ministries", "events", "testimonials", "contact"],
  clinic: ["hero", "about", "services", "team", "faq", "contact"],
  hospital: ["hero", "about", "services", "team", "stats", "contact"],
  hotel: ["hero", "rooms", "gallery", "testimonials", "faq", "contact"],
  ecommerce: ["hero", "products", "features", "testimonials", "pricing", "faq", "contact"],
  store: ["hero", "products", "features", "testimonials", "contact"],
  shop: ["hero", "products", "features", "testimonials", "contact"],
  portfolio: ["hero", "about", "projects", "services", "testimonials", "contact"],
  agency: ["hero", "services", "projects", "process", "testimonials", "contact"],
  dashboard: ["hero", "features", "stats", "pricing", "faq", "contact"],
  app: ["hero", "features", "stats", "pricing", "faq", "contact"],
  blog: ["hero", "about", "blog", "gallery", "contact"],
  event: ["hero", "events", "gallery", "pricing", "faq", "contact"],
};

const LAYOUT_DEFAULTS = {
  restaurant: "showcase",
  cafe: "centered",
  school: "editorial",
  church: "editorial",
  clinic: "split",
  hospital: "split",
  hotel: "showcase",
  ecommerce: "split",
  store: "split",
  shop: "split",
  portfolio: "centered",
  agency: "showcase",
  dashboard: "split",
  app: "split",
  blog: "editorial",
  event: "showcase",
};

const GENERIC_PROMPT_WORDS = new Set([
  "a",
  "an",
  "and",
  "app",
  "black",
  "bold",
  "brand",
  "bright",
  "business",
  "clean",
  "creative",
  "custom",
  "dark",
  "digital",
  "for",
  "gold",
  "interactive",
  "landing",
  "light",
  "luxury",
  "modern",
  "online",
  "page",
  "platform",
  "portal",
  "premium",
  "professional",
  "red",
  "responsive",
  "simple",
  "site",
  "store",
  "the",
  "website",
  "with",
]);

function toTitleCase(value) {
  return value
    .replace(/[-_]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "benito-project";
}

function getDefaultSections(type, profileKey) {
  return PROFILE_SECTION_DEFAULTS[profileKey] || DEFAULT_SECTIONS[type] || DEFAULT_SECTIONS.universal;
}

function inferWebsiteType(prompt) {
  const lowerPrompt = prompt.toLowerCase();

  if (/\b(login|sign in|signin|sign up|signup|auth)\b/.test(lowerPrompt)) {
    return "login";
  }

  if (/\b(portfolio|resume|cv|personal brand)\b/.test(lowerPrompt)) {
    return "portfolio";
  }

  if (/\b(landing page|landing|campaign page|launch page|product page|marketing site)\b/.test(lowerPrompt)) {
    return "landing";
  }

  if (/\b(dashboard|portal|workspace|web app|admin|platform)\b/.test(lowerPrompt)) {
    return "business";
  }

  return "universal";
}

function inferTheme(prompt) {
  const lowerPrompt = prompt.toLowerCase();

  if (/\b(light|bright|white)\b/.test(lowerPrompt)) {
    return "light";
  }

  if (/\b(red|crimson|maroon|burgundy|sunset|warm)\b/.test(lowerPrompt)) {
    return "sunset";
  }

  if (/\b(ocean|blue|teal|aqua)\b/.test(lowerPrompt)) {
    return "ocean";
  }

  return "dark";
}

function inferStyleMood(prompt) {
  const lowerPrompt = prompt.toLowerCase();

  if (/\bminimal\b/.test(lowerPrompt)) {
    return "minimal";
  }

  if (/\b(creative|expressive|artistic)\b/.test(lowerPrompt)) {
    return "creative";
  }

  if (/\b(bold|premium|luxury|strong)\b/.test(lowerPrompt)) {
    return "bold";
  }

  return "professional";
}

function sanitizePromptLabel(value) {
  return value
    .replace(/\b(build|create|generate|start|scaffold|make|design)\b/gi, "")
    .replace(/\b(modern|professional|clean|simple|bold|creative|responsive|beautiful|interactive|premium|luxury|dark|light|red|gold|black)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .replace(/^(a|an|the)\s+/i, "")
    .trim();
}

function sanitizeSectionPhrase(value) {
  return sanitizePromptLabel(
    value
      .replace(/\b(sections?|blocks?|areas?|pages?|website|site|app)\b/gi, "")
      .replace(/[.]/g, " ")
  ).trim();
}

function isMeaningfulDescriptor(value) {
  const parts = slugify(value).split("-").filter(Boolean);

  return parts.length > 0 && parts.some((part) => !GENERIC_PROMPT_WORDS.has(part));
}

function createFallbackProfile(prompt, type) {
  const promptMatch = prompt.match(
    /\b([a-z][a-z0-9\s&'-]{1,30})\s+(website|site|store|shop|dashboard|portal|platform|app|blog|school|church|hotel|clinic|hospital|restaurant|agency|studio|brand|service|page)\b/i
  );
  const defaultByType = {
    portfolio: { label: "personal brand", brand: "Alex Morgan", subject: "a personal brand", key: "portfolio" },
    landing: { label: "brand launch", brand: "Signal Foundry", subject: "a new launch", key: "landing" },
    business: { label: "business service", brand: "Bright Ledger", subject: "a business presence", key: "business" },
    login: { label: "secure access", brand: "VaultDesk", subject: "a secure login flow", key: "login" },
    universal: { label: "custom website", brand: "Aurelia Studio", subject: "a custom online presence", key: "universal" },
  };

  if (promptMatch) {
    const raw = sanitizePromptLabel(promptMatch[1]);

    if (isMeaningfulDescriptor(raw)) {
      const label = raw.toLowerCase();
      return {
        key: slugify(raw),
        label,
        brand: toTitleCase(raw),
        subject: `a ${label} website`,
      };
    }
  }

  return defaultByType[type] || defaultByType.universal;
}

function getProfile(prompt, type) {
  const lowerPrompt = prompt.toLowerCase();
  const matchedProfile = SUBJECT_PROFILES.find((profile) => lowerPrompt.includes(profile.key));

  if (matchedProfile) {
    return matchedProfile;
  }

  return createFallbackProfile(prompt, type);
}

function inferBrandName(prompt, fallbackBrand) {
  const match = prompt.match(
    /\bfor\s+([a-z0-9][a-z0-9\s&'-]{2,40}?)(?=\s+(with|using|that|who|featuring|including)\b|[.,]|$)/i
  );

  if (!match) {
    return fallbackBrand;
  }

  const candidate = match[1].trim();

  if (
    /^(a|an|the)\s/i.test(candidate) ||
    candidate.length > 28 ||
    !isMeaningfulDescriptor(candidate)
  ) {
    return fallbackBrand;
  }

  return toTitleCase(candidate);
}

function buildTemplateLabel(prompt, websiteType) {
  const labelMatch = prompt.match(
    /\b([a-z0-9][a-z0-9\s&'-]{1,28})\s+(website|site|store|shop|dashboard|portal|platform|app|blog|school|church|hotel|clinic|hospital|restaurant|agency|studio|brand|page)\b/i
  );
  const defaultLabels = {
    portfolio: "Portfolio",
    landing: "Landing Page",
    business: "Business Site",
    login: "Login Page",
    universal: "Custom Website",
  };

  if (labelMatch) {
    const cleanedLabel = sanitizePromptLabel(labelMatch[1]);

    if (isMeaningfulDescriptor(cleanedLabel)) {
      return toTitleCase(`${cleanedLabel} ${labelMatch[2]}`);
    }
  }

  return defaultLabels[websiteType] || defaultLabels.universal;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findAliasIndex(text, alias) {
  const matcher = new RegExp(`\\b${escapeRegex(alias).replace(/\s+/g, "\\s+")}\\b`, "i");
  const match = matcher.exec(text);
  return match ? match.index : -1;
}

function findSectionKey(fragment) {
  let matchedKey = "";
  let matchedLength = 0;

  Object.entries(SECTION_DEFINITIONS).forEach(([sectionKey, definition]) => {
    definition.aliases.forEach((alias) => {
      if (findAliasIndex(fragment, alias) !== -1 && alias.length > matchedLength) {
        matchedKey = sectionKey;
        matchedLength = alias.length;
      }
    });
  });

  return matchedKey;
}

function extractRequestedSectionPhrases(prompt) {
  const phrases = [];
  const matcher = /\b(?:with|including|featuring|plus)\s+([^.;]+)/gi;
  let match = matcher.exec(prompt);

  while (match) {
    const clause = match[1]
      .split(/,| and | & | plus /i)
      .map((part) => sanitizeSectionPhrase(part))
      .filter(Boolean);

    clause.forEach((part) => phrases.push(part));
    match = matcher.exec(prompt);
  }

  return phrases;
}

function inferSections(prompt, type, profileKey) {
  const matches = [];
  const customSections = {};

  Object.entries(SECTION_DEFINITIONS).forEach(([sectionKey, definition]) => {
    let firstIndex = Number.POSITIVE_INFINITY;

    definition.aliases.forEach((alias) => {
      const index = findAliasIndex(prompt, alias);

      if (index !== -1 && index < firstIndex) {
        firstIndex = index;
      }
    });

    if (firstIndex !== Number.POSITIVE_INFINITY) {
      matches.push({
        key: sectionKey,
        index: firstIndex,
      });
    }
  });

  let customSeed = prompt.length + 1;

  extractRequestedSectionPhrases(prompt).forEach((phrase) => {
    const knownKey = findSectionKey(phrase);
    const phraseIndex = prompt.toLowerCase().indexOf(phrase.toLowerCase());

    if (knownKey) {
      matches.push({
        key: knownKey,
        index: phraseIndex !== -1
          ? phraseIndex
          : customSeed++,
      });
      return;
    }

    if (!isMeaningfulDescriptor(phrase)) {
      return;
    }

    const customKey = `custom-${slugify(phrase)}`;

    if (!customSections[customKey]) {
      customSections[customKey] = {
        title: toTitleCase(phrase),
      };
    }

    matches.push({
      key: customKey,
      index: phraseIndex !== -1 ? phraseIndex : customSeed++,
    });
  });

  const resolvedSections = matches.length
    ? matches
        .sort((left, right) => left.index - right.index)
        .map((item) => item.key)
    : getDefaultSections(type, profileKey);

  const dedupedSections = [...new Set(resolvedSections)];

  if (!dedupedSections.includes("hero")) {
    dedupedSections.unshift("hero");
  }

  return {
    sections: dedupedSections,
    customSections,
  };
}

function inferLayoutVariant(prompt, websiteType, profileKey, styleMood) {
  const lowerPrompt = prompt.toLowerCase();

  if (/\b(editorial|magazine|journal|newspaper)\b/.test(lowerPrompt)) {
    return "editorial";
  }

  if (/\b(showcase|gallery|lookbook|luxury|fashion|cinematic)\b/.test(lowerPrompt)) {
    return "showcase";
  }

  if (/\b(centered|center|minimal|clean|simple)\b/.test(lowerPrompt) || styleMood === "minimal") {
    return "centered";
  }

  if (LAYOUT_DEFAULTS[profileKey]) {
    return LAYOUT_DEFAULTS[profileKey];
  }

  if (websiteType === "portfolio") {
    return "centered";
  }

  return "split";
}

function inferFontPreset(prompt, websiteType, styleMood, layoutVariant) {
  const lowerPrompt = prompt.toLowerCase();

  if (/\b(editorial|magazine|journal|luxury)\b/.test(lowerPrompt) || layoutVariant === "editorial") {
    return "editorial";
  }

  if (/\b(friendly|playful|soft)\b/.test(lowerPrompt) || websiteType === "universal") {
    return "friendly";
  }

  if (styleMood === "creative" || /\b(futuristic|tech|startup|modern)\b/.test(lowerPrompt)) {
    return "modern";
  }

  if (styleMood === "bold" || layoutVariant === "showcase") {
    return "geometric";
  }

  return "modern";
}

function buildContext(prompt) {
  const websiteType = inferWebsiteType(prompt);
  const profile = getProfile(prompt, websiteType);
  const theme = inferTheme(prompt);
  const styleMood = inferStyleMood(prompt);
  const { sections, customSections } = inferSections(prompt, websiteType, profile.key);
  const brandName = inferBrandName(prompt, profile.brand);
  const layoutVariant = inferLayoutVariant(prompt, websiteType, profile.key, styleMood);
  const fontPreset = inferFontPreset(prompt, websiteType, styleMood, layoutVariant);
  const templateLabel = buildTemplateLabel(prompt, websiteType);

  return {
    prompt,
    websiteType,
    theme,
    styleMood,
    layoutVariant,
    fontPreset,
    sections,
    customSections,
    brandName,
    industryLabel: profile.label,
    profileKey: profile.key,
    subjectLine: profile.subject,
    templateLabel,
    projectName: slugify(templateLabel),
  };
}

function createStats(context) {
  const sectionCount = context.sections.filter((section) => section !== "hero").length;

  if (context.websiteType === "login") {
    return [
      { value: "02", label: "clear auth paths" },
      { value: String(sectionCount).padStart(2, "0"), label: "support blocks" },
      { value: "100%", label: "mobile ready" },
    ];
  }

  if (context.websiteType === "portfolio") {
    return [
      { value: String(sectionCount).padStart(2, "0"), label: "featured areas" },
      { value: "Live", label: "editing workflow" },
      { value: "100%", label: "responsive-ready" },
    ];
  }

  return [
    { value: String(sectionCount).padStart(2, "0"), label: "key sections" },
    { value: toTitleCase(context.layoutVariant), label: "layout style" },
    { value: "100%", label: "mobile ready" },
  ];
}

function getSectionLabel(sectionKey, context) {
  if (context.customSections && context.customSections[sectionKey]) {
    return context.customSections[sectionKey].title;
  }

  if (SECTION_DEFINITIONS[sectionKey]) {
    return SECTION_DEFINITIONS[sectionKey].title;
  }

  return toTitleCase(sectionKey);
}

function joinLabels(values) {
  const labels = (values || []).filter(Boolean);

  if (!labels.length) {
    return "";
  }

  if (labels.length === 1) {
    return labels[0];
  }

  if (labels.length === 2) {
    return `${labels[0]} and ${labels[1]}`;
  }

  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

function describeStyleMood(styleMood) {
  const labels = {
    bold: "bold visual presence",
    creative: "creative art direction",
    minimal: "clean minimal styling",
    professional: "polished professional styling",
  };

  return labels[styleMood] || labels.professional;
}

function getHeroConfig(context, sectionLabels) {
  const sectionSummary =
    joinLabels(sectionLabels).toLowerCase() ||
    "clear storytelling, strong sections, and an easy next step";
  const styleSummary = describeStyleMood(context.styleMood);

  const heroByProfile = {
    restaurant: {
      eyebrow: "Dining experience",
      title: "A place where flavour, atmosphere, and hospitality meet.",
      text: `${context.brandName} brings together signature dishes, memorable ambience, and a smoother path into ${sectionSummary}.`,
      primaryCta: "View menu",
      secondaryCta: "Reserve a table",
    },
    cafe: {
      eyebrow: "Cafe culture",
      title: "Warm, stylish, and ready for everyday rituals.",
      text: `${context.brandName} is presented with inviting storytelling, a stronger brand mood, and space for ${sectionSummary}.`,
      primaryCta: "See the menu",
      secondaryCta: "Plan a visit",
    },
    school: {
      eyebrow: "Education excellence",
      title: "A confident learning journey starts with the right environment.",
      text: `${context.brandName} brings together academic direction, student life, and clear routes into ${sectionSummary}.`,
      primaryCta: "Explore programs",
      secondaryCta: "Book a visit",
    },
    church: {
      eyebrow: "Faith and community",
      title: "A welcoming place to worship, grow, and belong.",
      text: `${context.brandName} makes it easier to discover ministries, rhythms, and community life through ${sectionSummary}.`,
      primaryCta: "Plan your visit",
      secondaryCta: "See ministries",
    },
    clinic: {
      eyebrow: "Trusted care",
      title: "Care that feels clear, calm, and dependable from the first click.",
      text: `${context.brandName} uses ${styleSummary} to guide visitors into services, support, and the right next action through ${sectionSummary}.`,
      primaryCta: "Book consultation",
      secondaryCta: "View services",
    },
    hospital: {
      eyebrow: "Healthcare access",
      title: "Clear information and confident care, presented with calm authority.",
      text: `${context.brandName} combines trust-building content, practical guidance, and strong structure across ${sectionSummary}.`,
      primaryCta: "Find care",
      secondaryCta: "See departments",
    },
    hotel: {
      eyebrow: "Refined hospitality",
      title: "Stay beautifully in a space designed for comfort and ease.",
      text: `${context.brandName} uses elevated visuals and a smoother experience to lead guests through ${sectionSummary}.`,
      primaryCta: "View rooms",
      secondaryCta: "Book a stay",
    },
    ecommerce: {
      eyebrow: "Curated collection",
      title: "A premium shopping experience built to hold attention and convert.",
      text: `${context.brandName} blends strong product presentation with clear pathways into ${sectionSummary}.`,
      primaryCta: "Shop now",
      secondaryCta: "See featured items",
    },
    store: {
      eyebrow: "Curated collection",
      title: "A sharper storefront with more confidence, clarity, and momentum.",
      text: `${context.brandName} balances brand storytelling with conversion-focused paths through ${sectionSummary}.`,
      primaryCta: "Shop now",
      secondaryCta: "Browse collection",
    },
    shop: {
      eyebrow: "Curated collection",
      title: "A sharper storefront with more confidence, clarity, and momentum.",
      text: `${context.brandName} balances brand storytelling with conversion-focused paths through ${sectionSummary}.`,
      primaryCta: "Shop now",
      secondaryCta: "Browse collection",
    },
    portfolio: {
      eyebrow: "Selected work",
      title: "Work presented with clarity, confidence, and personality.",
      text: `${context.brandName} turns experience, outcomes, and proof into a stronger digital presence across ${sectionSummary}.`,
      primaryCta: "View work",
      secondaryCta: "Start a conversation",
    },
    agency: {
      eyebrow: "Creative direction",
      title: "Strategy, design, and delivery that move brands forward.",
      text: `${context.brandName} uses ${styleSummary} and a distinct ${context.layoutVariant} layout to lead visitors through ${sectionSummary}.`,
      primaryCta: "See projects",
      secondaryCta: "Book a strategy call",
    },
    dashboard: {
      eyebrow: "Modern product",
      title: "Complex workflows made clearer, faster, and easier to trust.",
      text: `${context.brandName} brings product clarity to ${sectionSummary} with a cleaner interface direction and stronger hierarchy.`,
      primaryCta: "Request a demo",
      secondaryCta: "See features",
    },
    app: {
      eyebrow: "Modern product",
      title: "A cleaner digital product experience built around real workflow needs.",
      text: `${context.brandName} helps users move more confidently through ${sectionSummary} with better structure and clearer visual priority.`,
      primaryCta: "Request a demo",
      secondaryCta: "See features",
    },
    blog: {
      eyebrow: "Editorial perspective",
      title: "Stories, ideas, and updates shaped for thoughtful readers.",
      text: `${context.brandName} makes space for insight, consistency, and engagement through ${sectionSummary}.`,
      primaryCta: "Read the latest",
      secondaryCta: "Browse articles",
    },
    event: {
      eyebrow: "Save the date",
      title: "Build anticipation for the moments people will not want to miss.",
      text: `${context.brandName} uses a stronger digital experience to spotlight ${sectionSummary} and keep visitors engaged.`,
      primaryCta: "See schedule",
      secondaryCta: "Reserve your spot",
    },
  };

  const fallbackByType = {
    login: {
      eyebrow: "Secure access",
      title: `A focused access experience for ${context.brandName}.`,
      text: "Keep sign-in clear, trustworthy, and easy to extend into a fuller authentication flow.",
      primaryCta: "Sign in",
      secondaryCta: "Create account",
    },
    landing: {
      eyebrow: "Launch faster",
      title: "A polished launch experience built around what matters first.",
      text: `${context.brandName} combines strong hierarchy, confident visuals, and a clean journey into ${sectionSummary}.`,
      primaryCta: "Get started",
      secondaryCta: "See details",
    },
    business: {
      eyebrow: "Business clarity",
      title: "A more confident digital presence for complex offers and growing teams.",
      text: `${context.brandName} makes value easier to understand by organizing ${sectionSummary} inside a more intentional structure.`,
      primaryCta: "Get started",
      secondaryCta: "See details",
    },
    universal: {
      eyebrow: "Custom website",
      title: "A polished digital presence built around what matters most.",
      text: `${context.brandName} brings together ${sectionSummary} inside a refined experience with ${styleSummary}.`,
      primaryCta: "Get started",
      secondaryCta: "See details",
    },
  };

  return (
    heroByProfile[context.profileKey] ||
    fallbackByType[context.websiteType] ||
    fallbackByType.universal
  );
}

function createHero(context) {
  const sectionLabels = context.sections
    .filter((section) => section !== "hero")
    .slice(0, 3)
    .map((section) => getSectionLabel(section, context));
  const heroConfig = getHeroConfig(context, sectionLabels);

  return {
    eyebrow: heroConfig.eyebrow,
    title: heroConfig.title,
    text: heroConfig.text,
    supportLabel: "Highlights",
    supportTitle: sectionLabels.length ? sectionLabels.join(" / ") : context.templateLabel,
    supportText: `${context.brandName} pairs a ${context.layoutVariant} layout with ${describeStyleMood(context.styleMood)} so visitors can move naturally through the page.`,
    primaryCta: heroConfig.primaryCta,
    secondaryCta: heroConfig.secondaryCta,
    stats: createStats(context),
  };
}

function createGridItems(sectionKey, context) {
  const brand = context.brandName;
  const label = context.industryLabel;
  const customTitle = getSectionLabel(sectionKey, context);

  const library = {
    about: [
      {
        title: "Clear story",
        meta: "Brand foundation",
        body: `${brand} is positioned with a sharper message, stronger hierarchy, and a more trustworthy first impression.`,
      },
      {
        title: "Distinct identity",
        meta: "Visual direction",
        body: `The experience reflects ${label} expectations while giving ${brand} a recognizable look and feel of its own.`,
      },
      {
        title: "Built to grow",
        meta: "Long-term use",
        body: "Additional sections, launches, and deeper content can be added over time without losing the overall direction.",
      },
    ],
    services: [
      {
        title: "Primary offer",
        meta: "What matters first",
        body: "Lead with the strongest service, capability, or promise so visitors understand the core value immediately.",
      },
      {
        title: "Support offer",
        meta: "Expansion path",
        body: "Use this area for supporting services, secondary packages, or add-on value that deepens the main offer.",
      },
      {
        title: "Why choose this",
        meta: "Decision trigger",
        body: "Highlight a process, guarantee, or experience detail that helps the visitor feel more confident about taking action.",
      },
    ],
    features: [
      {
        title: "Fast to understand",
        meta: "Clarity",
        body: "A cleaner hierarchy helps visitors understand what the product or service actually does without digging around.",
      },
      {
        title: "Designed for action",
        meta: "Conversion",
        body: "This section can explain the exact outcomes, benefits, or workflow steps that matter most to the audience.",
      },
      {
        title: "Easy to extend",
        meta: "System",
        body: "It works as a starter now while leaving room for more detail, integrations, or deeper content later.",
      },
    ],
    programs: [
      {
        title: "Core pathway",
        meta: "Program one",
        body: "Use this block for the main program, department, or track you want visitors to understand first.",
      },
      {
        title: "Growth pathway",
        meta: "Program two",
        body: "Support the main offer with another program, level, or pathway that shows broader depth.",
      },
      {
        title: "Guided support",
        meta: "Program three",
        body: "Add mentorship, advising, community support, or another confidence-building detail here.",
      },
    ],
    menu: [
      {
        title: "Signature picks",
        meta: "Chef selection",
        body: "Use this area for hero dishes, seasonal menus, or the best first impression from the brand.",
      },
      {
        title: "Crowd favorites",
        meta: "Best sellers",
        body: "Showcase popular combinations, quick highlights, or standout drinks and desserts.",
      },
      {
        title: "Something special",
        meta: "Limited run",
        body: "Feature a special plate, tasting experience, or seasonal offering to keep the page feeling alive.",
      },
    ],
    rooms: [
      {
        title: "Signature stay",
        meta: "Featured room",
        body: "Show off the room or suite that best represents the overall feel of the property.",
      },
      {
        title: "Comfort option",
        meta: "Flexible stay",
        body: "Use this block for a more approachable room type, family option, or practical accommodation.",
      },
      {
        title: "Premium suite",
        meta: "Upgrade path",
        body: "Highlight what makes the premium experience worth choosing when guests want more space or atmosphere.",
      },
    ],
    ministries: [
      {
        title: "Gathering rhythm",
        meta: "Community",
        body: "Use this card for services, weekly rhythms, or the core way people first connect with the church.",
      },
      {
        title: "Care and outreach",
        meta: "Mission",
        body: "Explain community care, outreach, discipleship, or the visible impact beyond the main gathering.",
      },
      {
        title: "Next steps",
        meta: "Belonging",
        body: "Point visitors toward small groups, volunteer teams, youth, or another clear place to join in.",
      },
    ],
    team: [
      {
        title: "Lead direction",
        meta: "Team role",
        body: "Use this area for the lead voice, founding team, or the person shaping the overall experience.",
      },
      {
        title: "Operational support",
        meta: "Team role",
        body: "Feature the people who keep the organization moving well behind the scenes and on the front line.",
      },
      {
        title: "Client-facing guidance",
        meta: "Team role",
        body: "Highlight the role that helps visitors, customers, families, or guests feel supported after first contact.",
      },
    ],
    products: [
      {
        title: "Hero product",
        meta: "Best first impression",
        body: "Feature the flagship offer, drop, or signature product that sets the tone for the whole catalog.",
      },
      {
        title: "Everyday favorite",
        meta: "Popular pick",
        body: "Use this block for the dependable product that tends to convert well or carry the most demand.",
      },
      {
        title: "Premium choice",
        meta: "Upsell path",
        body: "Introduce the higher-tier option with stronger detail, better positioning, or elevated presentation.",
      },
    ],
    projects: [
      {
        title: "Featured proof",
        meta: "Case study",
        body: "Swap this card with a real outcome, launch, or transformation that proves the work has substance.",
      },
      {
        title: "Visible result",
        meta: "Metric or story",
        body: "Use a number, milestone, or before-and-after snapshot so the value feels grounded in reality.",
      },
      {
        title: "What changed",
        meta: "Impact",
        body: "Make it obvious what the client, business, or audience got after the work was done.",
      },
    ],
    blog: [
      {
        title: "Lead insight",
        meta: "Recent article",
        body: "Use this slot for the clearest thought piece, guide, or perspective that sets the tone of the journal.",
      },
      {
        title: "Practical guide",
        meta: "How-to",
        body: "Feature an article that teaches something specific and gives visitors a reason to stay longer.",
      },
      {
        title: "Fresh update",
        meta: "News or story",
        body: "Keep the platform feeling current with a newer post, release note, or viewpoint piece.",
      },
    ],
    events: [
      {
        title: "Flagship moment",
        meta: "Main event",
        body: "Use this for the biggest upcoming event, gathering, launch, or session visitors should see first.",
      },
      {
        title: "Weekly rhythm",
        meta: "Recurring",
        body: "This block works well for repeat sessions, services, classes, or community touchpoints.",
      },
      {
        title: "Special session",
        meta: "Limited feature",
        body: "Highlight something time-sensitive so the page feels active and worth revisiting.",
      },
    ],
    process: [
      {
        title: "Discover",
        meta: "Step 01",
        body: "Start by making the context, audience, and desired outcome clear before diving into execution.",
      },
      {
        title: "Shape",
        meta: "Step 02",
        body: "Refine the structure, message, and visual direction so the final experience feels intentional.",
      },
      {
        title: "Launch",
        meta: "Step 03",
        body: "Move into delivery, iteration, and follow-through with a structure that can keep improving.",
      },
    ],
  };

  if (library[sectionKey]) {
    return library[sectionKey];
  }

  return [
    {
      title: `${customTitle} overview`,
      meta: "Section overview",
      body: `Use this space to frame ${customTitle.toLowerCase()} in a way that feels specific to ${brand}.`,
    },
    {
      title: `${customTitle} highlights`,
      meta: "Key details",
      body: "Use this card for standout examples, practical details, or supporting content that belongs in this area.",
    },
    {
      title: `${customTitle} next step`,
      meta: "Action path",
      body: "Point visitors toward the next useful action, whether that is learning more, getting in touch, booking, or exploring further.",
    },
  ];
}

function createTestimonialItems(context) {
  const library = {
    school: [
      {
        quote: "The site made it much easier for families to understand the school, the programs, and what to do next.",
        name: "Parent community",
        role: "Admissions feedback",
      },
      {
        quote: "It finally captured the confidence and warmth we wanted people to feel before they even stepped on campus.",
        name: "School leadership",
        role: "Internal stakeholder",
      },
    ],
    hotel: [
      {
        quote: "The digital experience now reflects the calm, premium feel guests talk about when they stay with us.",
        name: "Recent guest",
        role: "Weekend traveller",
      },
      {
        quote: "It became far easier to showcase our rooms and guide visitors toward booking without clutter.",
        name: "Hospitality team",
        role: "Operations",
      },
    ],
    restaurant: [
      {
        quote: "The new presentation feels elevated and makes the atmosphere as appealing as the menu itself.",
        name: "Returning guest",
        role: "Dining review",
      },
      {
        quote: "It gives people a reason to book before they arrive because the brand feels more complete online.",
        name: "Restaurant team",
        role: "Management",
      },
    ],
    ecommerce: [
      {
        quote: "The storefront feels more premium now, and featured products stand out without overwhelming the page.",
        name: "Store visitor",
        role: "Customer feedback",
      },
      {
        quote: "The structure helped us highlight our best products while keeping the brand story intact.",
        name: "Commerce lead",
        role: "Growth team",
      },
    ],
    agency: [
      {
        quote: "The site finally reflects the level of strategy and polish we deliver for clients every day.",
        name: "Agency founder",
        role: "Creative direction",
      },
      {
        quote: "Visitors can understand what we do faster and move toward contact without friction.",
        name: "New business team",
        role: "Commercial lead",
      },
    ],
  };

  return (
    library[context.profileKey] || [
      {
        quote: "The new site finally captured the quality and confidence we wanted people to feel from the first visit.",
        name: "Client team",
        role: "Brand stakeholder",
      },
      {
        quote: "It became much easier to guide visitors toward the right next step without overexplaining everything.",
        name: "Operations lead",
        role: "Internal team",
      },
    ]
  );
}

function createPricingPlans() {
  return [
    {
      name: "Starter",
      price: "$99",
      description: "A clean first release",
      bullets: ["Core sections", "Responsive layout", "Editable files"],
    },
    {
      name: "Growth",
      price: "$299",
      description: "More depth and polish",
      bullets: ["Expanded storytelling", "Stronger hierarchy", "Conversion-focused flow"],
    },
  ];
}

function createFaqItems(context) {
  const library = {
    school: [
      {
        question: "When does admission support begin?",
        answer: "You can use this section to explain application windows, visit opportunities, and the first steps for prospective families.",
      },
      {
        question: "Can families visit before applying?",
        answer: "Yes. This block works well for campus visits, discovery calls, open days, or guided admissions conversations.",
      },
    ],
    church: [
      {
        question: "What should I expect on my first visit?",
        answer: "Use this answer to explain service times, welcome teams, children's options, or what a first Sunday looks like.",
      },
      {
        question: "How do I get connected beyond Sunday?",
        answer: "Highlight groups, serving opportunities, classes, or the clearest next step for someone who wants to belong.",
      },
    ],
    hotel: [
      {
        question: "Can I request a special stay package?",
        answer: "Yes. This area can cover custom experiences, celebrations, premium add-ons, or seasonal booking offers.",
      },
      {
        question: "Do you support group or event bookings?",
        answer: "Use this answer for group stays, event hosting, private bookings, or concierge support details.",
      },
    ],
    restaurant: [
      {
        question: "Do you take reservations for special occasions?",
        answer: "Yes. Use this answer for reservations, group dining, chef experiences, or private event requests.",
      },
      {
        question: "Are seasonal menus or specials available?",
        answer: "This is a good place to explain rotating menus, featured dishes, tasting nights, or limited-time offers.",
      },
    ],
    clinic: [
      {
        question: "How do I book an appointment?",
        answer: "Use this answer to explain consultations, booking channels, clinic hours, or referral guidance.",
      },
      {
        question: "Can I speak to someone before visiting?",
        answer: "Yes. This section can cover support calls, intake guidance, preparation steps, or service questions.",
      },
    ],
    hospital: [
      {
        question: "Where do I start if I am not sure which department I need?",
        answer: "Use this answer for triage guidance, enquiry routes, department navigation, or patient support contacts.",
      },
      {
        question: "Do you support follow-up or referral care?",
        answer: "This is a good area for referrals, specialist pathways, aftercare, or patient coordination information.",
      },
    ],
    ecommerce: [
      {
        question: "How quickly are orders processed?",
        answer: "Use this answer for fulfilment windows, shipping expectations, or collection timelines.",
      },
      {
        question: "Can customers return or exchange items?",
        answer: "This area works well for return policies, exchange windows, or support for product questions.",
      },
    ],
    event: [
      {
        question: "How do I secure my place?",
        answer: "Use this section for registration details, ticket release timing, or group attendance guidance.",
      },
      {
        question: "Will there be updates closer to the event?",
        answer: "Yes. This block can explain announcement channels, schedule updates, or attendee reminders.",
      },
    ],
  };

  return (
    library[context.profileKey] || [
      {
        question: "How quickly can we get started?",
        answer: "Use this section to explain timelines, onboarding steps, or what happens after the first enquiry.",
      },
      {
        question: "Can this experience grow over time?",
        answer: "Yes. The structure is designed to expand with new sections, offers, campaigns, and deeper content.",
      },
    ]
  );
}

function createContactDetails(context) {
  const domain = slugify(context.brandName).replace(/-/g, "");

  const library = {
    school: [
      `admissions@${domain}.edu`,
      "Campus visits and admissions conversations available",
      "Weekday responses for families, guardians, and students",
    ],
    church: [
      `hello@${domain}.org`,
      "Service times and community support available on request",
      "Connect with pastors, ministry leaders, or welcome teams",
    ],
    hotel: [
      `reservations@${domain}.com`,
      "Room bookings, stay enquiries, and concierge support",
      "Fast replies for private stays, groups, and celebrations",
    ],
    restaurant: [
      `reservations@${domain}.com`,
      "Dining reservations and private experience enquiries",
      "Fast replies for group bookings and special occasions",
    ],
    clinic: [
      `care@${domain}.com`,
      "Appointments, consultations, and pre-visit support",
      "Weekday responses from the care team",
    ],
    hospital: [
      `support@${domain}.com`,
      "Department guidance, referrals, and patient support",
      "Clear next steps for enquiries and follow-up care",
    ],
    ecommerce: [
      `support@${domain}.com`,
      "Orders, shipping questions, and customer care",
      "Fast replies for product support and purchase help",
    ],
  };

  return (
    library[context.profileKey] || [
      `hello@${domain}.com`,
      "Fast replies for new enquiries and project requests",
      "Clear support for bookings, questions, and next steps",
    ]
  );
}

function createGalleryItems(context) {
  return [
    {
      title: "Atmosphere",
      meta: "Visual direction",
      body: `Use this tile to show the tone and environment behind ${context.brandName}.`,
    },
    {
      title: "Key moments",
      meta: "Story frame",
      body: "Feature the strongest scenes, product views, rooms, spaces, or outcomes that sell the experience faster.",
    },
    {
      title: "Signature details",
      meta: "Close-up",
      body: "Call attention to the small details that make the project feel memorable instead of generic.",
    },
  ];
}

function createMetricItems(context) {
  return [
    {
      value: "01",
      label: "clear first impression",
      body: `${context.brandName} is framed to feel more credible and easier to understand from the opening screen.`,
    },
    {
      value: String(context.sections.length).padStart(2, "0"),
      label: "content touchpoints",
      body: "Each section gives the page another opportunity to build trust and guide visitors forward.",
    },
    {
      value: "Live",
      label: "refinement ready",
      body: "The experience can keep evolving through stronger copy, richer visuals, and deeper proof over time.",
    },
  ];
}

function createSectionContent(sectionKey, context) {
  const title = getSectionLabel(sectionKey, context);
  const commonIntro = {
    about: `${context.brandName} is designed to help ${context.subjectLine} feel clearer, more modern, and easier to trust from the first visit.`,
    services: "Use these cards for service lines, departments, capabilities, or offer pillars.",
    features: "This section works well for benefits, capabilities, system strengths, or key highlights.",
    programs: "Lay out the most important pathways, programs, or learning journeys clearly.",
    menu: "Use this space to showcase the strongest dishes, categories, or signature choices.",
    rooms: "Show the stay options in a way that helps visitors compare quickly and book confidently.",
    ministries: "Introduce the rhythms, communities, and next steps that help people connect.",
    team: "Make the people behind the work feel visible, trustworthy, and easy to understand.",
    products: "Use this section to frame the catalog or featured product range more intentionally.",
    projects: "Proof-based sections work best when they feel specific, credible, and easy to scan.",
    blog: "This section helps the project feel current, thoughtful, and rich with useful depth.",
    events: "Use this area for upcoming moments, recurring gatherings, or time-sensitive highlights.",
    process: "A process section makes the path from interest to action feel simpler and more trustworthy.",
  };

  if (sectionKey === "testimonials") {
    return {
      title: "Trust signals",
      intro: "A few concise quotes help the page feel more credible and complete.",
      renderType: "quotes",
      items: createTestimonialItems(context),
    };
  }

  if (sectionKey === "pricing") {
    return {
      title: "Plans or packages",
      intro: "Use pricing when the project needs tiers, packages, memberships, or clearer offer framing.",
      renderType: "pricing",
      plans: createPricingPlans(),
    };
  }

  if (sectionKey === "faq") {
    return {
      title: "Questions",
      intro: "FAQ helps remove hesitation before the final action.",
      renderType: "faq",
      items: createFaqItems(context),
    };
  }

  if (sectionKey === "contact") {
    return {
      title: "Get in touch",
      intro: "Keep the final step visible, simple, and easy to trust.",
      renderType: "contact",
      details: createContactDetails(context),
    };
  }

  if (sectionKey === "gallery") {
    return {
      title,
      intro: "Gallery sections help the page feel more visual and less repetitive when the prompt calls for showcase energy.",
      renderType: "gallery",
      items: createGalleryItems(context),
    };
  }

  if (sectionKey === "stats") {
    return {
      title,
      intro: "Metrics or proof points can change the page rhythm and make the story feel more grounded.",
      renderType: "metrics",
      items: createMetricItems(context),
    };
  }

  return {
    title,
    intro:
      commonIntro[sectionKey] ||
      `${title} gives ${context.brandName} more room to explain what matters most and move visitors toward the next action.`,
    renderType: "grid",
    items: createGridItems(sectionKey, context),
  };
}

function buildContent(context) {
  const sections = {};

  context.sections
    .filter((section) => section !== "hero")
    .forEach((sectionKey) => {
      sections[sectionKey] = createSectionContent(sectionKey, context);
    });

  return {
    pageTitle: `${context.brandName} | ${context.templateLabel}`,
    navLabel: context.brandName,
    hero: createHero(context),
    sections,
  };
}

function indentBlock(value, spaces) {
  const indent = " ".repeat(spaces);

  return String(value || "")
    .split("\n")
    .map((line) => (line ? `${indent}${line}` : ""))
    .join("\n");
}

function findSectionByHint(sections, hints) {
  for (const hint of hints) {
    const match = sections.find(
      (section) => section === hint || section.includes(hint)
    );

    if (match) {
      return match;
    }
  }

  return "";
}

function resolveHeroTarget(label, sections, fallback) {
  const lowerLabel = String(label || "").toLowerCase();

  if (/program|course/.test(lowerLabel)) {
    return findSectionByHint(sections, ["programs", "admissions", "contact"]) || fallback;
  }

  if (/admission|apply|visit/.test(lowerLabel)) {
    return findSectionByHint(sections, ["admissions", "contact"]) || fallback;
  }

  if (/menu|table|dining|reserve/.test(lowerLabel)) {
    return findSectionByHint(sections, ["menu", "contact"]) || fallback;
  }

  if (/room|stay/.test(lowerLabel)) {
    return findSectionByHint(sections, ["rooms", "contact"]) || fallback;
  }

  if (/call|contact|conversation|get started/.test(lowerLabel)) {
    return findSectionByHint(sections, ["contact"]) || fallback;
  }

  if (/minist/.test(lowerLabel)) {
    return findSectionByHint(sections, ["ministries", "contact"]) || fallback;
  }

  if (/service|care|department|consultation/.test(lowerLabel)) {
    return findSectionByHint(sections, ["services", "contact"]) || fallback;
  }

  if (/shop|collection|product|featured/.test(lowerLabel)) {
    return findSectionByHint(sections, ["products", "contact"]) || fallback;
  }

  if (/project|work/.test(lowerLabel)) {
    return findSectionByHint(sections, ["projects", "contact"]) || fallback;
  }

  if (/feature|demo/.test(lowerLabel)) {
    return findSectionByHint(sections, ["features", "contact"]) || fallback;
  }

  if (/article|read|journal/.test(lowerLabel)) {
    return findSectionByHint(sections, ["blog", "contact"]) || fallback;
  }

  if (/schedule|event|spot/.test(lowerLabel)) {
    return findSectionByHint(sections, ["events", "contact"]) || fallback;
  }

  if (/detail|about/.test(lowerLabel)) {
    return findSectionByHint(sections, ["about", "features", "services"]) || fallback;
  }

  return fallback;
}

function renderHero(hero, context) {
  const nonHeroSections = context.sections.filter((section) => section !== "hero");
  const primaryFallback =
    findSectionByHint(nonHeroSections, ["contact"]) || nonHeroSections[0] || "";
  const secondaryFallback =
    findSectionByHint(nonHeroSections, ["about"]) || nonHeroSections[1] || nonHeroSections[0] || "";
  const primaryTarget = resolveHeroTarget(hero.primaryCta, nonHeroSections, primaryFallback);
  const secondaryTarget = resolveHeroTarget(hero.secondaryCta, nonHeroSections, secondaryFallback);

  const statMarkup = hero.stats
    .map(
      (item) => `<li class="stat-card">
        <strong>${item.value}</strong>
        <span>${item.label}</span>
      </li>`
    )
    .join("\n");

  const actionMarkup = `<div class="hero-actions">
  <a href="${primaryTarget ? `#${primaryTarget}` : "#"}" class="button primary">${hero.primaryCta}</a>
  <a href="${secondaryTarget ? `#${secondaryTarget}` : "#"}" class="button secondary">${hero.secondaryCta}</a>
</div>`;

  const supportMarkup = `<article class="hero-panel-card">
  <p class="eyebrow">${hero.supportLabel}</p>
  <h3>${hero.supportTitle}</h3>
  <p>${hero.supportText}</p>
</article>`;

  if (context.layoutVariant === "centered") {
    return `<section class="hero hero-centered reveal-block">
      <div class="hero-copy">
        <p class="eyebrow">${hero.eyebrow}</p>
        <h1>${hero.title}</h1>
        <p>${hero.text}</p>
${indentBlock(actionMarkup, 8)}
      </div>
      <div class="hero-center-stack">
${indentBlock(supportMarkup, 8)}
        <ul class="stats-list">
${indentBlock(statMarkup, 10)}
        </ul>
      </div>
    </section>`;
  }

  if (context.layoutVariant === "editorial") {
    return `<section class="hero hero-editorial reveal-block">
      <div class="hero-copy">
        <p class="eyebrow">${hero.eyebrow}</p>
        <h1>${hero.title}</h1>
        <p>${hero.text}</p>
${indentBlock(actionMarkup, 8)}
      </div>
      <div class="hero-side-stack">
${indentBlock(supportMarkup, 8)}
        <ul class="stats-list">
${indentBlock(statMarkup, 10)}
        </ul>
      </div>
    </section>`;
  }

  if (context.layoutVariant === "showcase") {
    return `<section class="hero hero-showcase reveal-block">
      <div class="hero-copy">
        <p class="eyebrow">${hero.eyebrow}</p>
        <h1>${hero.title}</h1>
        <p>${hero.text}</p>
${indentBlock(actionMarkup, 8)}
      </div>
      <div class="hero-side-stack">
${indentBlock(supportMarkup, 8)}
        <ul class="stats-list">
${indentBlock(statMarkup, 10)}
        </ul>
      </div>
    </section>`;
  }

  return `<section class="hero hero-split reveal-block">
    <div class="hero-copy">
      <p class="eyebrow">${hero.eyebrow}</p>
      <h1>${hero.title}</h1>
      <p>${hero.text}</p>
${indentBlock(actionMarkup, 6)}
    </div>
    <div class="hero-side-stack">
${indentBlock(supportMarkup, 6)}
      <ul class="stats-list">
${indentBlock(statMarkup, 8)}
      </ul>
    </div>
  </section>`;
}

function renderGridSection(id, section) {
  const cards = indentBlock(
    section.items
      .map(
        (item) => `<article class="info-card">
  <h3>${item.title}</h3>
  ${item.meta ? `<p class="meta">${item.meta}</p>` : ""}
  <p>${item.body}</p>
</article>`
      )
      .join("\n"),
    6
  );

  return `<section id="${id}" class="content-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="card-grid">
${cards}
    </div>
  </section>`;
}

function renderTestimonials(id, section) {
  const items = indentBlock(
    section.items
      .map(
        (item) => `<article class="quote-card">
  <p class="quote-mark">"</p>
  <p>${item.quote}</p>
  <strong>${item.name}</strong>
  <span>${item.role}</span>
</article>`
      )
      .join("\n"),
    6
  );

  return `<section id="${id}" class="content-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="card-grid">
${items}
    </div>
  </section>`;
}

function renderGallery(id, section) {
  const items = indentBlock(
    section.items
      .map(
        (item) => `<article class="gallery-card">
  <span class="gallery-meta">${item.meta}</span>
  <h3>${item.title}</h3>
  <p>${item.body}</p>
</article>`
      )
      .join("\n"),
    6
  );

  return `<section id="${id}" class="content-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="gallery-grid">
${items}
    </div>
  </section>`;
}

function renderMetrics(id, section) {
  const items = indentBlock(
    section.items
      .map(
        (item) => `<article class="metric-card">
  <strong>${item.value}</strong>
  <span>${item.label}</span>
  <p>${item.body}</p>
</article>`
      )
      .join("\n"),
    6
  );

  return `<section id="${id}" class="content-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="metrics-grid">
${items}
    </div>
  </section>`;
}

function renderPricing(id, section) {
  const items = indentBlock(
    section.plans
      .map(
        (plan) => `<article class="plan-card">
  <p class="plan-name">${plan.name}</p>
  <h3>${plan.price}</h3>
  <p>${plan.description}</p>
  <ul>
${indentBlock(plan.bullets.map((bullet) => `<li>${bullet}</li>`).join("\n"), 4)}
  </ul>
</article>`
      )
      .join("\n"),
    6
  );

  return `<section id="${id}" class="content-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="card-grid pricing-grid">
${items}
    </div>
  </section>`;
}

function renderFaq(id, section) {
  const items = indentBlock(
    section.items
      .map(
        (item) => `<details class="faq-item">
  <summary>${item.question}</summary>
  <p>${item.answer}</p>
</details>`
      )
      .join("\n"),
    6
  );

  return `<section id="${id}" class="content-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="faq-list">
${items}
    </div>
  </section>`;
}

function renderContact(id, section) {
  const details = indentBlock(
    section.details.map((detail) => `<li>${detail}</li>`).join("\n"),
    10
  );

  return `<section id="${id}" class="content-section contact-section reveal-block">
    <div class="section-heading">
      <p class="eyebrow">${id}</p>
      <h2>${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <div class="contact-grid">
      <article class="info-card">
        <h3>Contact details</h3>
        <ul class="detail-list">
${details}
        </ul>
      </article>
      <form class="contact-form">
        <label>
          <span>Name</span>
          <input type="text" placeholder="Your name" />
        </label>
        <label>
          <span>Email</span>
          <input type="email" placeholder="you@example.com" />
        </label>
        <label>
          <span>Message</span>
          <textarea rows="4" placeholder="Tell us about your project"></textarea>
        </label>
        <button type="submit" class="button primary">Send message</button>
      </form>
    </div>
  </section>`;
}

function renderSection(sectionKey, content) {
  const section = content.sections[sectionKey];

  if (!section) {
    return "";
  }

  if (section.renderType === "quotes") {
    return renderTestimonials(sectionKey, section);
  }

  if (section.renderType === "pricing") {
    return renderPricing(sectionKey, section);
  }

  if (section.renderType === "faq") {
    return renderFaq(sectionKey, section);
  }

  if (section.renderType === "contact") {
    return renderContact(sectionKey, section);
  }

  if (section.renderType === "gallery") {
    return renderGallery(sectionKey, section);
  }

  if (section.renderType === "metrics") {
    return renderMetrics(sectionKey, section);
  }

  return renderGridSection(sectionKey, section);
}

function createHtmlDocument(content, context) {
  const navigation = indentBlock(
    context.sections
      .filter((section) => section !== "hero")
      .map((section) => `<a href="#${section}">${getSectionLabel(section, context)}</a>`)
      .join("\n"),
    10
  );

  const sectionsMarkup = indentBlock(
    context.sections
      .filter((section) => section !== "hero")
      .map((section) => renderSection(section, content))
      .join("\n\n"),
    8
  );

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${content.pageTitle}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&family=Sora:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div class="site-shell ${context.theme} ${context.styleMood} layout-${context.layoutVariant}">
      <header class="site-header reveal-block">
        <a class="brand-mark" href="#">${content.navLabel}</a>
        <nav class="site-nav">
${navigation}
        </nav>
      </header>
      <main>
${indentBlock(renderHero(content.hero, context), 8)}
${sectionsMarkup}
      </main>
      <footer class="site-footer reveal-block">
        <p>&copy; ${new Date().getFullYear()} ${content.navLabel}. All rights reserved.</p>
      </footer>
    </div>
    <script src="./script.js"></script>
  </body>
</html>`;
}

function createCss(context) {
  const theme = THEME_PRESETS[context.theme] || THEME_PRESETS.dark;
  const font = FONT_PRESETS[context.fontPreset] || FONT_PRESETS.modern;
  const shellWidth =
    context.layoutVariant === "editorial"
      ? "1240px"
      : context.layoutVariant === "centered"
        ? "1080px"
        : "1180px";

  const modeStyles = {
    minimal: `
.hero,
.content-section,
.site-header,
.site-footer {
  box-shadow: none;
}
`,
    bold: `
.hero h1 {
  letter-spacing: -0.05em;
}

.info-card,
.quote-card,
.plan-card,
.stat-card {
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;
}

.info-card:hover,
.quote-card:hover,
.plan-card:hover,
.stat-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-alt);
  box-shadow: 0 18px 40px var(--accent-alt-glow);
}
`,
    creative: `
.hero,
.content-section {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02)),
    linear-gradient(135deg, var(--accent-alt-glow), transparent 44%);
}
`,
    professional: "",
  };

  const layoutStyles = {
    split: `
.hero.hero-split {
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
}
`,
    centered: `
.hero.hero-centered {
  grid-template-columns: 1fr;
  text-align: center;
  padding: 3.2rem 2.2rem;
}

.hero.hero-centered .hero-copy {
  max-width: 760px;
  margin: 0 auto;
}

.hero.hero-centered .hero-actions {
  justify-content: center;
}

.hero-center-stack {
  display: grid;
  gap: 1rem;
  max-width: 860px;
  margin: 0 auto;
}

.hero.hero-centered .stats-list {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.site-shell.layout-centered .card-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
`,
    showcase: `
.hero.hero-showcase {
  grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
  padding: 2.3rem;
}

.hero.hero-showcase::after {
  width: 22rem;
  height: 22rem;
  inset: auto -12% -18% auto;
}

.site-shell.layout-showcase .gallery-card:nth-child(2) {
  transform: translateY(1.2rem);
}
`,
    editorial: `
.hero.hero-editorial {
  grid-template-columns: minmax(0, 1.4fr) minmax(300px, 0.8fr);
  align-items: start;
  padding: 2.7rem 2.3rem;
}

.hero.hero-editorial h1 {
  max-width: 10ch;
  font-size: clamp(3rem, 5vw, 5.4rem);
}

.site-shell.layout-editorial .site-header {
  border-radius: 18px;
}

.site-shell.layout-editorial .content-section {
  padding: 1.8rem;
}
`,
  };

  return `:root {
  --page-bg: ${theme.pageBg};
  --page-bg-end: ${theme.pageBgEnd};
  --surface: ${theme.surface};
  --surface-alt: ${theme.surfaceAlt};
  --text-main: ${theme.textMain};
  --text-soft: ${theme.textSoft};
  --accent: ${theme.accent};
  --accent-strong: ${theme.accentStrong};
  --accent-alt: ${theme.accentAlt};
  --accent-glow: ${theme.accentGlow};
  --accent-alt-glow: ${theme.accentAltGlow};
  --border: ${theme.border};
  --shadow: ${theme.shadow};
  --display: ${font.display};
  --body-font: ${font.body};
  --mono: "IBM Plex Mono", monospace;
  --radius-xl: 28px;
  --radius-lg: 20px;
  --radius-md: 14px;
  --shell-width: ${shellWidth};
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: var(--body-font);
  background:
    radial-gradient(circle at top left, var(--accent-glow), transparent 28%),
    radial-gradient(circle at top right, var(--accent-alt-glow), transparent 28%),
    linear-gradient(180deg, var(--page-bg) 0%, var(--page-bg-end) 100%);
  color: var(--text-main);
}

h1,
h2,
h3,
.brand-mark {
  font-family: var(--display);
}

a {
  color: inherit;
  text-decoration: none;
}

.site-shell {
  width: min(var(--shell-width), calc(100% - 2rem));
  margin: 0 auto;
  padding: 1.2rem 0 2rem;
}

.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.2rem;
  margin-bottom: 1.25rem;
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  box-shadow: 0 22px 50px var(--shadow);
  backdrop-filter: blur(12px);
}

.brand-mark,
.eyebrow {
  font-family: var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.brand-mark {
  font-size: 0.78rem;
  color: var(--accent-alt);
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  color: var(--text-soft);
  font-size: 0.95rem;
}

.site-nav a {
  transition: color 180ms ease, transform 180ms ease;
}

.site-nav a:hover {
  color: var(--accent-alt);
  transform: translateY(-1px);
}

.hero,
.content-section,
.site-footer {
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  box-shadow: 0 24px 64px var(--shadow);
}

.hero {
  display: grid;
  gap: 1rem;
  padding: 2rem;
  overflow: hidden;
  position: relative;
}

.hero::after {
  content: "";
  position: absolute;
  inset: auto -10% -25% auto;
  width: 18rem;
  height: 18rem;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent-alt-glow), transparent 70%);
  pointer-events: none;
}

.hero h1,
.section-heading h2,
.plan-card h3 {
  margin: 0;
  line-height: 1.05;
}

.hero h1 {
  max-width: 12ch;
  font-size: clamp(2.4rem, 4vw, 4.8rem);
}

.hero p,
.section-heading p,
.info-card p,
.quote-card p,
.faq-item p,
.plan-card p,
.detail-list li,
label span {
  color: var(--text-soft);
  line-height: 1.7;
}

.hero-actions,
.card-grid,
.pricing-grid,
.contact-grid,
.gallery-grid,
.metrics-grid,
.hero-side-stack {
  display: grid;
  gap: 1rem;
}

.hero-actions {
  grid-template-columns: repeat(2, minmax(0, max-content));
  margin-top: 1.3rem;
}

.hero-side-stack {
  align-content: start;
}

.hero-panel-card,
.metric-card,
.gallery-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.hero-panel-card {
  padding: 1.1rem 1.15rem;
}

.hero-panel-card h3 {
  margin: 0.35rem 0 0.5rem;
  font-size: 1.2rem;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.95rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  transition: transform 180ms ease, opacity 180ms ease, border-color 180ms ease;
}

.button.primary {
  background: linear-gradient(135deg, var(--accent), var(--accent-alt));
  color: white;
}

.button.secondary {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border);
}

.button:hover {
  transform: translateY(-1px);
}

:focus-visible {
  outline: 2px solid var(--accent-alt);
  outline-offset: 2px;
}

body.enhanced .reveal-block {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 420ms ease, transform 420ms ease;
}

body.enhanced .reveal-block.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.stats-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.9rem;
  align-content: center;
}

.stat-card,
.info-card,
.quote-card,
.plan-card,
.contact-form,
.faq-item {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.stat-card {
  padding: 1rem 1.1rem;
}

.stat-card strong {
  display: block;
  font-size: 1.7rem;
}

.stat-card span,
.meta,
.quote-card span,
.plan-name {
  color: var(--text-soft);
}

.content-section {
  margin-top: 1.2rem;
  padding: 1.6rem;
}

.section-heading {
  max-width: 42rem;
  margin-bottom: 1.2rem;
}

.card-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.info-card,
.quote-card,
.plan-card {
  padding: 1.2rem;
}

.gallery-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gallery-card {
  min-height: 220px;
  padding: 1.2rem;
  display: grid;
  align-content: end;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.05)),
    linear-gradient(135deg, var(--accent-alt-glow), transparent 52%);
}

.gallery-meta {
  font-family: var(--mono);
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-alt);
}

.gallery-card h3,
.metric-card strong {
  margin: 0.35rem 0 0.55rem;
}

.metrics-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.metric-card {
  padding: 1.25rem;
}

.metric-card strong {
  display: block;
  font-size: clamp(1.7rem, 3vw, 2.8rem);
}

.metric-card span {
  display: inline-block;
  margin-bottom: 0.55rem;
  color: var(--accent-alt);
  font-family: var(--mono);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.quote-card .quote-mark {
  margin: 0;
  font-size: 2rem;
  color: var(--accent-alt);
}

.pricing-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.plan-card ul,
.detail-list {
  margin: 1rem 0 0;
  padding-left: 1.2rem;
}

.faq-list {
  display: grid;
  gap: 0.8rem;
}

.faq-item {
  padding: 1rem 1.2rem;
}

.faq-item summary {
  cursor: pointer;
  font-weight: 700;
}

.contact-grid {
  grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1.1fr);
}

.contact-form {
  padding: 1.1rem;
  display: grid;
  gap: 0.9rem;
}

.contact-form label {
  display: grid;
  gap: 0.5rem;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 0.9rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-main);
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: var(--accent-alt);
  box-shadow: 0 0 0 3px var(--accent-alt-glow);
}

.site-footer {
  padding: 1rem 1.2rem;
  margin-top: 1.2rem;
  text-align: center;
}

${layoutStyles[context.layoutVariant] || ""}

${modeStyles[context.styleMood] || ""}

@media (max-width: 940px) {
  .hero,
  .contact-grid,
  .pricing-grid,
  .card-grid,
  .gallery-grid,
  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .hero-actions {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .site-shell {
    width: min(calc(100% - 1rem), 1200px);
  }

  .site-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .hero,
  .content-section,
  .site-footer {
    padding: 1.1rem;
  }
}`;
}

function createJs() {
  return `document.body.classList.add("enhanced");

document.querySelectorAll(".reveal-block").forEach((block, index) => {
  window.setTimeout(() => {
    block.classList.add("is-visible");
  }, 60 * index);
});

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");

  if (!button) {
    return;
  }

  const originalLabel = button.textContent;
  button.textContent = "Message queued";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = originalLabel;
    button.disabled = false;
  }, 1400);
});
`;
}

function bundleFromFiles(files) {
  return {
    html: files["index.html"] || "",
    css: files["style.css"] || "",
    js: files["script.js"] || "",
  };
}

function ensureHtmlDocument(markup) {
  const hasDocument = /<html[\s>]/i.test(markup);
  const hasBody = /<body[\s>]/i.test(markup);

  if (hasDocument) {
    let enhanced = markup;

    if (!/<meta\s+name=["']viewport["']/i.test(enhanced)) {
      enhanced = enhanced.replace(
        /<head>/i,
        "<head>\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />"
      );
    }

    if (!/<title>/i.test(enhanced)) {
      enhanced = enhanced.replace(/<head>/i, "<head>\n    <title>Improved Starter</title>");
    }

    if (!/\blang=/i.test(enhanced)) {
      enhanced = enhanced.replace(/<html/i, "<html lang=\"en\"");
    }

    return enhanced;
  }

  const body = hasBody ? markup : `<body>\n${markup}\n  </body>`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Improved Starter</title>
  </head>
  ${body}
</html>`;
}

function getImprovementCss(goal) {
  const base = `:focus-visible {
  outline: 2px solid #d0463b;
  outline-offset: 2px;
}

img,
iframe {
  max-width: 100%;
}

body {
  line-height: 1.6;
}`;

  const responsive = `
@media (max-width: 720px) {
  .hero,
  .card-grid,
  .pricing-grid,
  .contact-grid {
    grid-template-columns: 1fr !important;
  }
}`;

  const polish = `
.button,
button,
.info-card,
.quote-card,
.plan-card {
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}

.button:hover,
button:hover,
.info-card:hover,
.quote-card:hover,
.plan-card:hover {
  transform: translateY(-2px);
}`;

  if (goal === "responsive") {
    return `${base}\n${responsive}`;
  }

  if (goal === "polish") {
    return `${base}\n${responsive}\n${polish}`;
  }

  return base;
}

function improveBundle(bundle, goal) {
  const safeBundle = {
    html: ensureHtmlDocument(bundle.html),
    css: `${bundle.css}\n\n${getImprovementCss(goal)}`.trim(),
    js: bundle.js || createJs(),
  };

  return safeBundle;
}

function analyzeBundle(bundle) {
  const diagnostics = [];

  if (!/<!DOCTYPE html>/i.test(bundle.html)) {
    diagnostics.push({
      severity: "high",
      file: "index.html",
      title: "Missing doctype",
      detail: "Add <!DOCTYPE html> so the page renders in standards mode.",
    });
  }

  if (!/<meta[^>]+name=["']viewport["']/i.test(bundle.html)) {
    diagnostics.push({
      severity: "medium",
      file: "index.html",
      title: "Missing viewport meta",
      detail: "Add a viewport tag so the layout scales better on phones and tablets.",
    });
  }

  if (!/<title>[^<]+<\/title>/i.test(bundle.html)) {
    diagnostics.push({
      severity: "medium",
      file: "index.html",
      title: "Missing page title",
      detail: "Add a meaningful title so the preview and exported project are labeled properly.",
    });
  }

  if (!/@media\s*\(/.test(bundle.css)) {
    diagnostics.push({
      severity: "medium",
      file: "style.css",
      title: "No responsive breakpoint",
      detail: "Add at least one media query so the layout adapts to smaller screens.",
    });
  }

  if (!/:focus-visible/.test(bundle.css) && !/:focus/.test(bundle.css)) {
    diagnostics.push({
      severity: "low",
      file: "style.css",
      title: "No visible focus styles",
      detail: "Add focus styles so keyboard users can see where they are.",
    });
  }

  if (!bundle.js.trim()) {
    diagnostics.push({
      severity: "low",
      file: "script.js",
      title: "No JavaScript yet",
      detail: "This is fine if the page is intentionally static, but you can still add interactions later.",
    });
  }

  if (!diagnostics.length) {
    diagnostics.push({
      severity: "low",
      file: "workspace",
      title: "Project looks clean",
      detail: "The current workspace is in good shape. You can keep editing or prompt for more changes.",
    });
  }

  return diagnostics;
}

function resolvePromptIntent(prompt) {
  const lowerPrompt = prompt.toLowerCase();
  const existingProjectPrompt = /\b(my|current|existing|this)\b/.test(lowerPrompt);
  const buildPrompt =
    /\b(build|create|generate|start|scaffold|make)\b/.test(lowerPrompt) &&
    /\b(website|site|store|shop|dashboard|portal|blog|school|church|hotel|clinic|app|page)\b/.test(lowerPrompt);

  if (/\b(fix|repair|broken|debug|error|issue|problem)\b/.test(lowerPrompt)) {
    return "repair";
  }

  if (/\b(responsive|mobile|tablet)\b/.test(lowerPrompt) && (existingProjectPrompt || !buildPrompt)) {
    return "responsive";
  }

  if (/\b(polish|improve|refine|clean up|better spacing|better layout)\b/.test(lowerPrompt) && (existingProjectPrompt || !buildPrompt)) {
    return "polish";
  }

  if (/\b(review|analyse|analyze|audit|check)\b/.test(lowerPrompt) && !buildPrompt) {
    return "analyze";
  }

  return "generate";
}

function mergePrompt(previousPrompt, nextPrompt) {
  if (!previousPrompt) {
    return nextPrompt;
  }

  if (/^(make|change|update|turn|add|use|replace|switch|move|remove)\b/i.test(nextPrompt.trim())) {
    return `${previousPrompt}. ${nextPrompt}`;
  }

  return nextPrompt;
}

function createProjectFromPrompt(prompt) {
  const context = buildContext(prompt);
  const content = buildContent(context);
  const bundle = {
    html: createHtmlDocument(content, context),
    css: createCss(context),
    js: createJs(),
  };

  return {
    projectName: context.projectName,
    templateLabel: context.templateLabel,
    websiteType: context.websiteType,
    theme: context.theme,
    styleMood: context.styleMood,
    sections: context.sections,
    files: {
      "index.html": bundle.html,
      "style.css": bundle.css,
      "script.js": bundle.js,
    },
    diagnostics: analyzeBundle(bundle),
  };
}

module.exports = {
  STARTER_PROMPT,
  getDefaultSections,
  buildTemplateLabel,
  bundleFromFiles,
  resolvePromptIntent,
  mergePrompt,
  createProjectFromPrompt,
  improveBundle,
  analyzeBundle,
};
