"use client";
import "../styles/ForAdults.css";
import AdultsAboutLessons from "../components/ForAdultsComponents/AdultsAboutLessons";
import AdultsBanner from "../components/ForAdultsComponents/AdultsBanner";
import TestContainer from "../components/HomeComponents/TestContainer";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { IoMdCheckmark } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import SchoolchildrenTableContainer from "../components/SchoolchildrenComponents/SchoolchildrenTableContainer";
import FreeLessonContainer from "../components/HomeComponents/FreeLessonContainer";
export default function ForAdults() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const updateHash = () => setHash(window.location.hash.substring(1));

      updateHash();
      window.addEventListener("hashchange", updateHash);
      return () => window.removeEventListener("hashchange", updateHash);
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [hash]);
  const withOut = <IoCloseSharp className="withOutMark" />;
  const withCheck = <IoMdCheckmark className="withCheckMark" />;
  const plans = [
    { name: "Light", subtitle: "для старту" },
    { name: "Standard", subtitle: "для стабільного прогресу" },
    { name: "Smart", subtitle: "для максимального результату" },
  ];
  const features = [
    {
      name: "2 заняття на тиждень",
      values: [withCheck, withCheck, withCheck],
    },
    {
      name: "Домашні завдання",
      values: [withCheck, withCheck, withCheck],
    },
    {
      name: "Спільний чат з викладачем",
      values: [withCheck, withCheck, withCheck],
    },
    {
      name: "Доступ до онлайн-платформи з інтерактивними завданнями та матеріалами",
      values: [withOut, withCheck, withCheck],
    },
    {
      name: "Відеопояснення від вчителя та аудіоматеріали",
      values: [withOut, withCheck, withCheck],
    },
    {
      name: "Щомісячний трекер прогресу",
      values: [withOut, withCheck, withCheck],
    },
    {
      name: "Індивідуальне заняття з викладачем",
      values: [
        withOut,
        withOut,
        <span key="smart-individual" className="pricing-table-cell-text">
          1 р/місяць
        </span>,
      ],
    },
    {
      name: "Розмовні клуби",
      values: [
        withOut,
        withOut,
        <span key="smart-clubs" className="pricing-table-cell-text">
          2 р/місяць
        </span>,
      ],
    },
  ];

  return (
    <div className="for-adults-container" id="for-adults">
      <AdultsBanner />
      <AdultsAboutLessons />
      <SchoolchildrenTableContainer plans={plans} features={features} />
      <FreeLessonContainer />
      <TestContainer
        backImg="/assets/background/backForTest2.png"
        backIsImg={false}
        footer={<Footer background={false} />}
      />
    </div>
  );
}
