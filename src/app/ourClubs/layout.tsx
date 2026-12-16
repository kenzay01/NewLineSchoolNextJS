import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Розмовні клуби англійської",
  description:
    "Розмовні та граматичні клуби New Study Line двічі на місяць: для дітей, підлітків і дорослих. Онлайн/офлайн, 60 хв, від 550 грн. Безкоштовно для Smart-пакетів.",
  alternates: {
    canonical: "https://newstudyline.com.ua/ourClubs",
  },
  openGraph: {
    title: "Розмовні клуби англійської | New Study Line",
    description:
      "Практика говоріння двічі на місяць у Борисполі та онлайн. Від 550 грн.",
    url: "https://newstudyline.com.ua/ourClubs",
  },
};

export default function OurClubsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
