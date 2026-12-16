import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Підготовка до ЄВІ",
  description:
    "Підготовка до ЄВІ з англійської у New Study Line: стратегії складання тесту, практика всіх секцій, онлайн та офлайн формати.",
  alternates: {
    canonical: "https://newstudyline.com.ua/prepareForEvi",
  },
  openGraph: {
    title: "Підготовка до ЄВІ | New Study Line",
    description:
      "Курси підготовки до ЄВІ з англійської мови в Борисполі та онлайн.",
    url: "https://newstudyline.com.ua/prepareForEvi",
  },
};

export default function PrepareForEviLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
