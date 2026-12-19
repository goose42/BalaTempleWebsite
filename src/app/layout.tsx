import type { Metadata } from "next";
import { Nunito_Sans, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TEMPLE_INFO } from "@/data/temple";

const latinFont = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-latin",
  display: "swap",
});

const tamilFont = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: TEMPLE_INFO.siteTitle,
    template: "%s | balatemple",
  },
  description:
    "Official website of Sri BalaTripuraSundari Temple (அருள்மிகு ஸ்ரீ பாலாத்ரிபுரஸுந்தரி ஆலயம்), Sattamangalam, Maraimalai Nagar, Tamil Nadu.",
  openGraph: {
    title: TEMPLE_INFO.nameEn,
    description:
      "Temple timings, daily poojas, Koti Archana, events, gallery, and spiritual articles for Sri BalaTripuraSundari Temple.",
    type: "website",
    locale: "en_IN",
    siteName: "balatemple",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${latinFont.variable} ${tamilFont.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-temple-slate antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-temple-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to Main Content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
