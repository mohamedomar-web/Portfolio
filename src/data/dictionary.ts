import type { Locale } from "@/types/portfolio";

export interface Dictionary {
  brand: {
    short: string;
    name: string;
  };
  nav: {
    work: string;
    github: string;
    stack: string;
    contact: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    switchLang: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    availability: string;
    greeting: string;
    name: string;
    role: string;
    bio: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaContact: string;
    cardLabel: string;
    reposCountLabel: string;
    locationLabel: string;
    lastPushLabel: string;
    languagesLabel: string;
    viewOnGithub: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filters: {
      all: string;
      fullstack: string;
      wordpress: string;
      ai: string;
    };
    liveDemo: string;
    sourceCode: string;
    details: string;
    featuredBadge: string;
    updatedLabel: string;
    modal: {
      close: string;
      highlightsTitle: string;
      languagesTitle: string;
      topicsTitle: string;
      visitLive: string;
      viewSource: string;
    };
  };
  githubSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cacheLive: string;
    cacheFallback: string;
    allLanguages: string;
    langBarTitle: string;
    stars: string;
    forks: string;
    updated: string;
    noDescription: string;
    emptyFilter: string;
    openRepo: string;
    openDemo: string;
  };
  stack: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pillars: {
      title: string;
      description: string;
      items: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    copyEmail: string;
    copied: string;
    sendEmail: string;
    emailSubject: string;
    telegram: string;
    githubProfile: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    manageProjects: string;
  };
  admin: {
    title: string;
    subtitle: string;
    backToPortfolio: string;
    loginTitle: string;
    loginDesc: string;
    usernameLabel: string;
    passwordLabel: string;
    invalidCredentials: string;
    envNotConfigured: string;
    signIn: string;
    signOut: string;
    syncNow: string;
    syncing: string;
    syncedSuccess: string;
    visibleLabel: string;
    hiddenLabel: string;
    featuredLabel: string;
    standardLabel: string;
    setupTitle: string;
    setupDesc: string;
    copyEnvSnippet: string;
    copiedEnv: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    brand: {
      short: "MO.",
      name: "Mohamed Omar",
    },
    nav: {
      work: "Projects",
      github: "GitHub",
      stack: "Stack",
      contact: "Contact",
      toggleThemeLight: "Switch to warm light mode",
      toggleThemeDark: "Switch to soft charcoal dark mode",
      switchLang: "عربي",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      availability: "Available for projects · Egypt",
      greeting: "Full-Stack, WordPress & AI Web Developer",
      name: "Mohamed Omar",
      role: "Building fast Next.js platforms, zero-plugin WordPress architectures, and practical AI integrations.",
      bio: "I design and ship bilingual (Arabic RTL & English LTR) web products — from custom relational WordPress systems to TypeScript & Next.js applications powered by Gemini AI and edge caching.",
      ctaPrimary: "Explore Projects",
      ctaSecondary: "GitHub Profile",
      ctaContact: "Get in Touch",
      cardLabel: "Live GitHub Snapshot",
      reposCountLabel: "Public Repos",
      locationLabel: "Based in",
      lastPushLabel: "Latest Push",
      languagesLabel: "Codebase Mix",
      viewOnGithub: "View @mohamedomar-web",
    },
    projects: {
      eyebrow: "Selected Work",
      heading: "Shipped platforms & engineering systems",
      subheading:
        "Production web applications and custom WordPress themes synced with GitHub, complete with live deployments.",
      filters: {
        all: "All Projects",
        fullstack: "Full-Stack & Next.js",
        wordpress: "WordPress",
        ai: "AI-Powered",
      },
      liveDemo: "Live Demo",
      sourceCode: "GitHub",
      details: "Case Study",
      featuredBadge: "Featured",
      updatedLabel: "Updated",
      modal: {
        close: "Close details",
        highlightsTitle: "Engineering Highlights",
        languagesTitle: "Language Breakdown",
        topicsTitle: "Topics & Stack",
        visitLive: "Open Live Site",
        viewSource: "Inspect Source on GitHub",
      },
    },
    githubSection: {
      eyebrow: "Open Source & Repositories",
      heading: "Synced directly from GitHub",
      subheading:
        "Every public repository is fetched via the GitHub REST API with 1-hour ISR caching. New repositories appear automatically.",
      cacheLive: "GitHub API · Cached 1h",
      cacheFallback: "Snapshot Mode · Cached",
      allLanguages: "All",
      langBarTitle: "Aggregated Language Distribution",
      stars: "Stars",
      forks: "Forks",
      updated: "Pushed",
      noDescription: "Production repository on GitHub.",
      emptyFilter: "No repositories match this language filter.",
      openRepo: "Repository",
      openDemo: "Live",
    },
    stack: {
      eyebrow: "Capabilities",
      heading: "Core engineering stack",
      subheading:
        "Focused on maintainable architecture, bilingual RTL/LTR interfaces, and fast cloud delivery.",
      pillars: [
        {
          title: "Frontend & Modern Web",
          description:
            "Responsive, accessible interfaces built for both Arabic RTL and English LTR.",
          items: [
            "Next.js 16 (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Bilingual RTL / LTR UX",
          ],
        },
        {
          title: "Backend & Databases",
          description:
            "Structured APIs and relational or document databases tuned for real traffic.",
          items: [
            "Node.js & Express.js",
            "PHP 8+ & REST APIs",
            "MySQL (Custom Schemas)",
            "MongoDB Atlas",
            "Turso (libSQL) & Drizzle",
          ],
        },
        {
          title: "WordPress Architecture",
          description:
            "Custom themes and multi-portal systems engineered without bloated plugins.",
          items: [
            "Zero-Plugin Custom Themes",
            "Custom Relational Tables",
            "Role-Based Portals",
            "Security Hardening",
          ],
        },
        {
          title: "AI & Cloud Delivery",
          description:
            "Practical AI workflows and automated deployments with edge caching.",
          items: [
            "Google Gemini 2.5 Flash",
            "Gemini Vision AI",
            "Telegram Admin Bots",
            "Vercel ISR & Edge Cache",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's build something reliable together",
      subheading:
        "Available for full-stack web applications, custom WordPress engineering, and bilingual product builds.",
      copyEmail: "Copy Email",
      copied: "Email Copied",
      sendEmail: "Send Email",
      emailSubject: "Project Inquiry — Mohamed Omar Portfolio",
      telegram: "Telegram",
      githubProfile: "GitHub",
    },
    footer: {
      rights: "Mohamed Omar. Crafted for reading comfort in light & dark mode.",
      builtWith: "Next.js · TypeScript · GitHub API · Vercel ISR",
      manageProjects: "Sign In",
    },
    admin: {
      title: "Portfolio Repository Visibility",
      subtitle:
        "Choose which GitHub repositories appear on your portfolio and mark featured projects.",
      backToPortfolio: "Back to Portfolio",
      loginTitle: "Sign In",
      loginDesc:
        "Enter your username and password to manage repository visibility.",
      usernameLabel: "Username",
      passwordLabel: "Password",
      invalidCredentials: "Invalid username or password.",
      envNotConfigured:
        "Set PORTFOLIO_ADMIN_USERNAME and PORTFOLIO_ADMIN_PASSWORD in Vercel Environment Variables to enable Sign In.",
      signIn: "Sign In",
      signOut: "Sign Out",
      syncNow: "Sync GitHub Cache",
      syncing: "Syncing...",
      syncedSuccess: "GitHub cache revalidated.",
      visibleLabel: "Visible",
      hiddenLabel: "Hidden",
      featuredLabel: "Featured",
      standardLabel: "Standard",
      setupTitle: "Environment Configuration",
      setupDesc:
        "To enable live toggling from this page, set PORTFOLIO_ADMIN_PASSWORD and GITHUB_TOKEN (with repo scope) in Vercel Environment Variables. You can also control visibility anytime by adding the topic 'portfolio-hide' or 'portfolio-featured' on GitHub.",
      copyEnvSnippet: "Copy Env Overrides",
      copiedEnv: "Copied!",
    },
  },
  ar: {
    brand: {
      short: "م.ع",
      name: "محمد عمر",
    },
    nav: {
      work: "المشاريع",
      github: "جيت هاب",
      stack: "التقنيات",
      contact: "تواصل",
      toggleThemeLight: "التبديل للوضع النهاري الدافئ",
      toggleThemeDark: "التبديل للوضع الليلي الفحمي الناعم",
      switchLang: "EN",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
    },
    hero: {
      availability: "متاح للمشاريع · مصر",
      greeting: "مطور ويب متكامل، ووردبريس والذكاء الاصطناعي",
      name: "محمد عمر",
      role: "أبني منصات Next.js سريعة، أنظمة ووردبريس مخصصة بدون إضافات، وتكاملات ذكاء اصطناعي عملية.",
      bio: "أصمم وأطور تطبيقات ويب ثنائية اللغة (عربي RTL وإنجليزي LTR) — من أنظمة ووردبريس المترابطة إلى تطبيقات TypeScript و Next.js المدعومة بـ Gemini AI والتخزين المؤقت.",
      ctaPrimary: "استعرض المشاريع",
      ctaSecondary: "حساب GitHub",
      ctaContact: "تواصل معي",
      cardLabel: "ملخص GitHub المباشر",
      reposCountLabel: "المستودعات",
      locationLabel: "الموقع",
      lastPushLabel: "آخر تحديث",
      languagesLabel: "توزيع اللغات",
      viewOnGithub: "زيارة @mohamedomar-web",
    },
    projects: {
      eyebrow: "أعمال مختارة",
      heading: "منصات منشورة وأنظمة هندسية",
      subheading:
        "تطبيقات ويب حقيقية وقوالب ووردبريس مخصصة مربوطة مباشرة بحساب GitHub مع روابط المعاينة الحية.",
      filters: {
        all: "كل المشاريع",
        fullstack: "Full-Stack و Next.js",
        wordpress: "ووردبريس",
        ai: "ذكاء اصطناعي",
      },
      liveDemo: "معاينة حية",
      sourceCode: "GitHub",
      details: "التفاصيل",
      featuredBadge: "مميز",
      updatedLabel: "تحديث",
      modal: {
        close: "إغلاق التفاصيل",
        highlightsTitle: "أبرز النقاط الهندسية",
        languagesTitle: "توزيع لغات البرمجة",
        topicsTitle: "التقنيات والوسوم",
        visitLive: "فتح الموقع المباشر",
        viewSource: "استعراض الكود على GitHub",
      },
    },
    githubSection: {
      eyebrow: "المصادر المفتوحة والمستودعات",
      heading: "مربوط مباشرة مع GitHub",
      subheading:
        "يتم جلب المستودعات العامة عبر GitHub REST API مع تخزين مؤقت (ISR) لمدة ساعة. أي مشروع جديد يظهر تلقائياً.",
      cacheLive: "GitHub API · مخزن لساعة",
      cacheFallback: "وضع النسخة الاحتياطية",
      allLanguages: "الكل",
      langBarTitle: "توزيع اللغات المجمع عبر المشاريع",
      stars: "نجوم",
      forks: "نسخ",
      updated: "آخر دفع",
      noDescription: "مستودع برمجي على GitHub.",
      emptyFilter: "لا توجد مستودعات مطابقة لهذه اللغة.",
      openRepo: "المستودع",
      openDemo: "معاينة",
    },
    stack: {
      eyebrow: "القدرات التقنية",
      heading: "التقنيات والخبرات الأساسية",
      subheading:
        "تركيز على البنية النظيفة، تجربة المستخدم ثنائية اللغة (RTL/LTR)، والنشر السحابي السريع.",
      pillars: [
        {
          title: "الواجهات والويب الحديث",
          description:
            "واجهات متجاوبة ومريحة للعين تدعم العربية والإنجليزية بسلاسة.",
          items: [
            "Next.js 16 (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "تجربة RTL / LTR متكاملة",
          ],
        },
        {
          title: "الخوادم وقواعد البيانات",
          description:
            "واجهات برمجية منظمة وقواعد بيانات علائقية ومستندات عالية الأداء.",
          items: [
            "Node.js & Express.js",
            "PHP 8+ & REST APIs",
            "MySQL (جداول مخصصة)",
            "MongoDB Atlas",
            "Turso (libSQL) & Drizzle",
          ],
        },
        {
          title: "هندسة ووردبريس",
          description:
            "قوالب مخصصة وأنظمة متعددة البوابات بدون الاعتماد على إضافات ثقيلة.",
          items: [
            "قوالب مخصصة بدون إضافات",
            "جداول MySQL مترابطة",
            "بوابات بصلاحيات متعددة",
            "تأمين وتحسين الأداء",
          ],
        },
        {
          title: "الذكاء الاصطناعي والسحابة",
          description:
            "أتمتة ذكية وتكاملات عملية مع نشر سحابي سريع.",
          items: [
            "Google Gemini 2.5 Flash",
            "Gemini Vision AI",
            "بوتات تليجرام للإدارة",
            "Vercel ISR & Edge Cache",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معي",
      heading: "لنبنِ مشروعك القادم باحترافية",
      subheading:
        "متاح لتطوير تطبيقات الويب المتكاملة، أنظمة ووردبريس المخصصة، والمنصات ثنائية اللغة.",
      copyEmail: "نسخ البريد",
      copied: "تم النسخ",
      sendEmail: "إرسال بريد",
      emailSubject: "استفسار حول مشروع جديد — بورتفوليو محمد عمر",
      telegram: "تليجرام",
      githubProfile: "GitHub",
    },
    footer: {
      rights: "محمد عمر. مصمم لراحة العين في الوضعين النهاري والليلي.",
      builtWith: "Next.js · TypeScript · GitHub API · Vercel ISR",
      manageProjects: "تسجيل الدخول",
    },
    admin: {
      title: "إدارة ظهور مشاريع GitHub",
      subtitle:
        "اختر المستودعات التي تظهر في البورتفوليو وحدد المشاريع المميزة.",
      backToPortfolio: "العودة للبورتفوليو",
      loginTitle: "تسجيل الدخول",
      loginDesc:
        "أدخل اسم المستخدم وكلمة المرور للتحكم في ظهور مشاريع GitHub.",
      usernameLabel: "اسم المستخدم",
      passwordLabel: "كلمة المرور",
      invalidCredentials: "اسم المستخدم أو كلمة المرور غير صحيحة.",
      envNotConfigured:
        "أضف PORTFOLIO_ADMIN_USERNAME و PORTFOLIO_ADMIN_PASSWORD في إعدادات Vercel لتفعيل تسجيل الدخول.",
      signIn: "تسجيل الدخول",
      signOut: "تسجيل الخروج",
      syncNow: "تحديث الكاش الآن",
      syncing: "جاري التحديث...",
      syncedSuccess: "تم تحديث بيانات GitHub بنجاح.",
      visibleLabel: "ظاهر",
      hiddenLabel: "مخفي",
      featuredLabel: "مميز",
      standardLabel: "عادي",
      setupTitle: "إعدادات البيئة (Environment Variables)",
      setupDesc:
        "لتفعيل التعديل المباشر من هنا، أضف PORTFOLIO_ADMIN_PASSWORD و GITHUB_TOKEN في إعدادات Vercel. كما يمكنك إخفاء أو تمييز أي مستودع بإضافة Topic باسم portfolio-hide أو portfolio-featured على GitHub.",
      copyEnvSnippet: "نسخ إعدادات Env",
      copiedEnv: "تم النسخ!",
    },
  },
};
