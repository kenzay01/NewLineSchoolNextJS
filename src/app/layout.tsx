import type { Metadata, Viewport } from "next";
import RootLayout from "./RootLayout";
import JsonLd from "./components/JsonLd";

const siteUrl = "https://newstudyline.com.ua";

export const metadata: Metadata = {
  title: {
    default: "New Study Line — школа англійської в Борисполі та онлайн",
    template: "%s | New Study Line",
  },
  description:
    "Школа англійської New Study Line у Борисполі: курси для дітей, підлітків і дорослих від 340 грн. Офіційний підготовчий центр Cambridge English з 2021 року. Онлайн та офлайн, групи до 8 учнів, підготовка до Cambridge Exams та IELTS.",
  keywords: [
    "школа англійської Бориспіль",
    "курси англійської мови",
    "англійська для дітей",
    "англійська для підлітків",
    "англійська для дорослих",
    "Cambridge English",
    "підготовка до Cambridge Exams",
    "IELTS Бориспіль",
    "онлайн англійська",
    "офлайн англійська",
    "New Study Line",
    "розмовний клуб англійської",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
  openGraph: {
    title: "New Study Line — школа англійської в Борисполі та онлайн",
    description:
      "Офіційний підготовчий центр Cambridge English. Курси для дітей, підлітків і дорослих від 340 грн. Онлайн та офлайн.",
    url: siteUrl,
    siteName: "New Study Line",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "New Study Line — школа англійської мови",
      },
    ],
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "New Study Line — школа англійської в Борисполі та онлайн",
    description:
      "Офіційний підготовчий центр Cambridge English. Курси для дітей, підлітків і дорослих від 340 грн.",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      uk: siteUrl,
    },
  },
  metadataBase: new URL(siteUrl),
  authors: [{ name: "New Study Line" }],
  creator: "New Study Line",
  publisher: "New Study Line",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "education",
  classification: "language school",
  applicationName: "New Study Line",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "New Study Line",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#BFA0BE",
  colorScheme: "light",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout>
      <JsonLd />
      {children}
    </RootLayout>
  );
}
