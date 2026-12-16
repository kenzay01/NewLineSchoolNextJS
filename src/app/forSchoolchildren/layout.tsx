import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Англійська для школярів",
  description:
    "Англійська для 1–11 класів у New Study Line: курс 10 місяців, групи до 8 учнів, онлайн/офлайн. Одне заняття від 340 грн. Підготовка до Cambridge Young Learners та НМТ.",
  alternates: {
    canonical: "https://newstudyline.com.ua/forSchoolchildren",
  },
  openGraph: {
    title: "Англійська для школярів | New Study Line",
    description:
      "Курси англійської для дітей і підлітків у Борисполі та онлайн. Від 340 грн за заняття.",
    url: "https://newstudyline.com.ua/forSchoolchildren",
  },
};

export default function ForSchoolchildrenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
