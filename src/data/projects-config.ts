import type { CuratedProjectMeta } from "@/types/portfolio";

export const PORTFOLIO_CONFIG = {
  defaultUsername: "mohamedomar-web",
  defaultHiddenRepos: ["mohamedomar-web"],
  hideTopics: ["portfolio-hide", "hide-portfolio"],
  featuredTopics: ["portfolio-featured", "featured"],
  excludeForks: true,
  excludeArchived: true,
  contact: {
    email: "mohamed_dev11@hotmail.com",
    github: "https://github.com/mohamedomar-web",
    telegram: "https://t.me/mohammad009",
    telegramHandle: "@mohammad009",
    location: {
      en: "Egypt",
      ar: "مصر",
    },
    linkedin: "",
    whatsapp: "",
    cvUrl: "",
  },
} as const;

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  PHP: "#777BB4",
  JavaScript: "#D9A825",
  CSS: "#5B7DB1",
  HTML: "#C95B3C",
  Python: "#3572A5",
  Shell: "#5E7B58",
  PowerShell: "#4D6D8E",
  Other: "#8C8376",
};

export const CURATED_PROJECTS: Record<string, CuratedProjectMeta> = {
  "seafood-menu-nextjs": {
    title: {
      en: "Asmak Abu Ammar — AI Seafood Storefront",
      ar: "أسماك أبو عمار — متجر ومنصة ذكاء اصطناعي",
    },
    tagline: {
      en: "Full-stack Arabic RTL storefront with Gemini 2.5 Flash menu automation & Telegram bot",
      ar: "متجر إلكتروني متكامل باللغة العربية مع أتمتة المنيو بـ Gemini 2.5 Flash وبوت تليجرام",
    },
    summary: {
      en: "Production seafood storefront and smart cooking assistant built on Next.js 16 App Router and Turso (libSQL) with Drizzle ORM, featuring 2x retina poster rendering and real-time Telegram order/admin workflows.",
      ar: "منصة متكاملة لبيع المأكولات البحرية ومساعد طهي ذكي مبنية على Next.js 16 وقاعدة بيانات Turso (libSQL) مع Drizzle ORM، وتدعم توليد بوسترات عالية الدقة وإدارة الطلبات عبر تليجرام.",
    },
    highlights: {
      en: [
        "Next.js 16 App Router + TypeScript with Turso (libSQL) & Drizzle ORM",
        "Google Gemini 2.5 Flash integration for smart cooking suggestions & menu automation",
        "Telegram Admin Bot for instant order notifications and catalog management",
        "2x Retina printable PNG menu poster renderer & mobile-first Arabic RTL UX",
      ],
      ar: [
        "تطوير متكامل بـ Next.js 16 و TypeScript مع قاعدة بيانات Turso و Drizzle ORM",
        "دمج Google Gemini 2.5 Flash لاقتراحات الطهي الذكية وأتمتة إدارة المنيو",
        "بوت تليجرام للإدارة لاستقبال إشعارات الطلبات وتحديث المنتجات لحظياً",
        "محرك لتصدير قوائم الطعام كصور عالية الدقة وتجربة استخدام عربية سلسة للموبايل",
      ],
    },
    categories: ["fullstack", "ai"],
    liveUrl: "https://asmak-abuammar.vercel.app",
    featured: true,
    featuredRank: 1,
    stackBadges: ["Next.js 16", "TypeScript", "Gemini 2.5", "Turso", "Telegram Bot"],
    previewDomain: "asmak-abuammar.vercel.app",
    accentHue: "terracotta",
  },
  "dar-real-estate": {
    title: {
      en: "DAR Real Estate — Luxury Property & CRM",
      ar: "دار للعقارات — منصة عقارية ونظام CRM",
    },
    tagline: {
      en: "Bilingual (AR RTL / EN LTR) luxury real estate platform for UAE & Saudi Arabia",
      ar: "منصة عقارات فاخرة ثنائية اللغة (عربي / إنجليزي) للإمارات والسعودية مع خرائط تفاعلية",
    },
    summary: {
      en: "Full-stack bilingual real estate showcase and lead-management CRM powered by Next.js 16, Tailwind CSS v4, interactive Leaflet property maps, MongoDB Atlas, and instant Telegram lead alerts.",
      ar: "منصة عقارية فاخرة ونظام إدارة عملاء (CRM) ثنائي اللغة مبني بـ Next.js 16 و Tailwind CSS v4، مع خرائط Leaflet تفاعلية، MongoDB Atlas، وتنبيهات فورية للعملاء عبر تليجرام.",
    },
    highlights: {
      en: [
        "Seamless Arabic (RTL) & English (LTR) switching with localized property data",
        "Interactive Leaflet map with custom property pins and filtering",
        "MongoDB Atlas backend for listings, inquiries, and lead CRM tracking",
        "Automated Telegram bot alerts for every new buyer or investor inquiry",
      ],
      ar: [
        "تبديل فوري بين العربية (RTL) والإنجليزية (LTR) مع توطين كامل للبيانات",
        "خريطة Leaflet تفاعلية لعرض العقارات وفلترتها حسب الموقع والسعر",
        "قاعدة بيانات MongoDB Atlas لإدارة الوحدات وطلبات العملاء (CRM)",
        "تنبيهات فورية عبر بوت تليجرام فور تسجيل أي عميل مهتم",
      ],
    },
    categories: ["fullstack"],
    liveUrl: "https://dar-real-estate-two.vercel.app",
    featured: true,
    featuredRank: 2,
    stackBadges: ["Next.js 16", "TypeScript", "Tailwind v4", "MongoDB", "Leaflet"],
    previewDomain: "dar-real-estate-two.vercel.app",
    accentHue: "ochre",
  },
  "rowad-al-omaraa": {
    title: {
      en: "Rowad Al-Omaraa Schools Platform",
      ar: "منصة مدارس رواد الأمراء التعليمية",
    },
    tagline: {
      en: "Zero-plugin custom WordPress theme & 7-portal school operations system",
      ar: "قالب ووردبريس مخصص بالكامل بدون إضافات خارجية مع 7 بوابات إدارية وتعليمية",
    },
    summary: {
      en: "Enterprise-grade dual-track school management platform engineered in pure WordPress & PHP 8+ without third-party plugins, backed by 21 custom relational MySQL tables and 7 role-based portals.",
      ar: "منصة متكاملة لإدارة المدارس ذات المسارين (وطني ودولي) مطورة بـ WordPress و PHP 8+ بدون أي إضافات خارجية، وتعتمد على 21 جدول MySQL مترابط و7 بوابات بصلاحيات مخصصة.",
    },
    highlights: {
      en: [
        "Zero third-party plugins — 100% custom PHP 8+ architecture & REST endpoints",
        "21 custom relational MySQL (wp_rao_*) tables for attendance, grades & fees",
        "7 dedicated role-based portals (Admin, Teachers, Students, Parents, etc.)",
        "Bilingual Arabic (RTL) & English (LTR) interface built for daily operations",
      ],
      ar: [
        "مبني بالكامل بدون إضافات خارجية (Zero Plugins) مع واجهات REST API مخصصة",
        "21 جدول MySQL مخصص لإدارة الحضور، الدرجات، والرسوم المدرسية",
        "7 بوابات مستقلة بصلاحيات دقيقة (الإدارة، المعلمون، الطلاب، أولياء الأمور)",
        "واجهة ثنائية اللغة (عربي RTL / إنجليزي LTR) مصممة للعمل اليومي",
      ],
    },
    categories: ["wordpress", "fullstack"],
    liveUrl: "https://rowadalomaraa.site.je/",
    featured: true,
    featuredRank: 3,
    stackBadges: ["WordPress", "PHP 8+", "MySQL", "REST API", "Zero Plugins"],
    previewDomain: "rowadalomaraa.site.je",
    accentHue: "sage",
  },
  "bahr-seafood-wp-theme": {
    title: {
      en: "BahrTheme — AI Seafood WordPress Theme",
      ar: "قالب بحر — قالب ووردبريس بالذكاء الاصطناعي",
    },
    tagline: {
      en: "Mobile-first RTL WordPress theme with Gemini Vision AI menu import",
      ar: "قالب ووردبريس عربي للموبايل مع استيراد المنيو عبر Gemini Vision AI",
    },
    summary: {
      en: "Custom mobile-first RTL Arabic WordPress theme crafted with Tailwind CSS v4, featuring Gemini 2.5 Flash Vision AI to digitize paper menus from photos and a built-in printable PNG menu generator.",
      ar: "قالب ووردبريس عربي مخصص للموبايل (Thumbs-First) مصمم بـ Tailwind CSS v4، يتيح استيراد قوائم الطعام من الصور باستخدام Gemini Vision AI وتوليد منيو جاهز للطباعة.",
    },
    highlights: {
      en: [
        "Custom WordPress theme engineered with PHP 8+ & Tailwind CSS v4",
        "Gemini 2.5 Flash Vision AI imports structured menu items from images",
        "Built-in printable PNG menu generator for store counters & social sharing",
        "Thumbs-first mobile storefront tuned for fast Arabic RTL ordering",
      ],
      ar: [
        "قالب ووردبريس مخصص بالكامل باستخدام PHP 8+ و Tailwind CSS v4",
        "استخدام Gemini Vision AI لقراءة صور المنيو الورقية وتحويلها لمنتجات رقمية",
        "مولد مدمج لقوائم الطعام كصور PNG جاهزة للطباعة والمشاركة",
        "تصميم موجه للموبايل لتصفح وطلب سريع باللغة العربية",
      ],
    },
    categories: ["wordpress", "ai"],
    liveUrl: "https://aboammar.site.je/",
    featured: true,
    featuredRank: 4,
    stackBadges: ["WordPress", "PHP 8+", "Tailwind v4", "Gemini Vision AI"],
    previewDomain: "aboammar.site.je",
    accentHue: "slate",
  },
};
