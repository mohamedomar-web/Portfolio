import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Readex_Pro,
  Source_Sans_3,
} from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioProvider";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const readexPro = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohamed Omar — Full-Stack, WordPress & AI Web Developer",
  description:
    "Portfolio of Mohamed Omar (mohamedomar-web): Next.js, TypeScript, custom WordPress engineering, REST APIs, and AI-powered web applications.",
  openGraph: {
    title: "Mohamed Omar — Full-Stack, WordPress & AI Web Developer",
    description:
      "Bilingual portfolio showcasing production Next.js platforms, custom WordPress architectures, and live GitHub repositories.",
    type: "website",
    locale: "en_US",
  },
};

const PRE_HYDRATION_SCRIPT = `
(function() {
  try {
    var storedTheme = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (storedTheme === 'dark' || storedTheme === 'light') ? storedTheme : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);

    var storedLocale = localStorage.getItem('portfolio-locale');
    var locale = (storedLocale === 'ar' || storedLocale === 'en') ? storedLocale : 'en';
    document.documentElement.setAttribute('lang', locale);
    document.documentElement.setAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${bricolage.variable} ${sourceSans.variable} ${jetbrainsMono.variable} ${readexPro.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_HYDRATION_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
