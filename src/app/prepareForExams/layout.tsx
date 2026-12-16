import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Підготовка до Cambridge Exams та IELTS",
  description:
    "Офіційний підготовчий центр Cambridge English з 2021 року. Підготовка до A2 Key, B1 Preliminary, B2 First, C1 Advanced та IELTS. Повний курс 9 місяців або експрес 3 місяці від 450 грн.",
  alternates: {
    canonical: "https://newstudyline.com.ua/prepareForExams",
  },
  openGraph: {
    title: "Підготовка до Cambridge Exams | New Study Line",
    description:
      "Підготовка до Cambridge English та IELTS у Борисполі. Іспити знову доступні в Україні.",
    url: "https://newstudyline.com.ua/prepareForExams",
  },
};

export default function PrepareForExamsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
