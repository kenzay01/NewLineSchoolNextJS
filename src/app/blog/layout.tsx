import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Блог про вивчення англійської",
  description:
    "Поради з вивчення англійської від New Study Line: як вчити слова, долати мовний бар’єр та готуватися до іспитів.",
  alternates: {
    canonical: "https://newstudyline.com.ua/blog",
  },
  openGraph: {
    title: "Блог New Study Line",
    description:
      "Корисні статті про вивчення англійської мови для дітей, підлітків і дорослих.",
    url: "https://newstudyline.com.ua/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
