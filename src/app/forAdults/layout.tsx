import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Англійська для дорослих A1–C1",
  description:
    "General English для дорослих у New Study Line: рівні A1–C1, курс 10 місяців, групи до 8 студентів. Онлайн/офлайн, одне заняття від 340 грн.",
  alternates: {
    canonical: "https://newstudyline.com.ua/forAdults",
  },
  openGraph: {
    title: "Англійська для дорослих A1–C1 | New Study Line",
    description:
      "Курси англійської для дорослих у Борисполі та онлайн. Рівні A1–C1 від 340 грн.",
    url: "https://newstudyline.com.ua/forAdults",
  },
};

export default function ForAdultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
