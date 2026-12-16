"use client";

import HighlightedTextWithDots from "../HomeComponents/styledComponents/HighlightedTextWithDots";
import "./styles/PrepareForExamsBanner.css";
import { useEffect, useState } from "react";
export default function PrepareForExamsBanner() {
  const bannerMidText = [
    "Підвищити рівень академічної англійської (відповідна граматика та словниковий запас)",
    "Ознайомити з форматом іспиту",
    "Відпрацювати всі вправи з кожної частини іспиту",
    "Навчити стратегіям успішної здачі",
    "підбираємо іспит і курс під рівень та цілі учня",
    "учнів готують наші викладачі з сертифікатами CELTA і TKT",
    "підтягуємо рівень і вчимо впевнено говорити на Speaking",
    "подаємо документи й організовуємо сам іспит",
  ];
  const [layoutForExamsBanner, setLayoutForExamsBanner] = useState("desktop");
  useEffect(() => {
    if (typeof window !== "undefined") {
      const updateLayout = () => {
        if (window.innerWidth < 768) {
          setLayoutForExamsBanner("mobile");
        } else {
          setLayoutForExamsBanner("desktop");
        }
      };
      updateLayout();
      window.addEventListener("resize", updateLayout);
      return () => window.removeEventListener("resize", updateLayout);
    }
  }, []);
  const isMobile = layoutForExamsBanner === "mobile";

  const midSection = (
    <div className="prepare-for-exams-banner-mid">
      <div className="prepare-for-exams-banner-mid-title">
        Саме тут ми допомагаємо:
      </div>
      <div className="prepare-for-exams-banner-mid-body">
        {bannerMidText.map((text, index) => {
          return (
            <div
              key={index}
              className="prepare-for-exams-banner-mid-body-item"
            >
              <div className="prepare-for-exams-banner-mid-body-item-img">
                <img
                  loading="lazy"
                  src="/assets/elements/arrow_right.png"
                  alt=""
                />
              </div>
              <div className="prepare-for-exams-banner-mid-body-item-text">
                {text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const rightImage = (
    <div className="prepare-for-exams-banner-right">
      <img
        loading="lazy"
        src="/assets/images/PrepareForExamsBanner.png"
        alt="Підготовка до Cambridge Exams у New Study Line"
      />
    </div>
  );

  return (
    <div className="prepare-for-exams-banner" id="prepare-for-exams">
      <div className="prepare-for-exams-banner-title">
        Підготовка до {isMobile ? <></> : <br />}
        <HighlightedTextWithDots
          colorText="#ffffff"
          colorBackground="#BFA0BEB2"
          colorDots="#AE88AD"
          widthDots={isMobile ? 8 : 10}
          widthBorder={isMobile ? 3 : 4}
        >
          Cambridge Exams
        </HighlightedTextWithDots>
      </div>
      <div className="prepare-for-exams-banner-content">
        <div className="prepare-for-exams-banner-left">
          <div className="pepare-for-exams-banner-left-upper">
            New Study Line — офіційний підготовчий центр{" "}
            <span>Cambridge English</span> з 2021 року та авторизований партнер
            екзаменаційного центру. І тепер ми професійно готуємо до таких
            іспитів:
          </div>
          <div className="pepare-for-exams-banner-left-lower">
            A2 Key (KET) for Schools <br /> B1 Preliminary (PET)+for schools{" "}
            <br /> B2 First (FCE)+ for schools <br /> C1 Advanced (CAE) <br />{" "}
            IELTS
          </div>
          <div className="prepare-for-exams-banner-formats">
            <div className="prepare-for-exams-banner-formats-title">
              Формати підготовки
            </div>
            <p>
              Повний курс — 9 місяців, експрес-курс — 3 місяці. Онлайн або
              офлайн.
            </p>
            <p>Група (4–8 учнів), міні-група (2–3) або індивідуально.</p>
            <p className="prepare-for-exams-banner-formats-price">
              Одне заняття від <span>450</span> грн
            </p>
          </div>
        </div>
        {isMobile ? (
          <div className="prepare-for-exams-combine-mobile">
            {midSection}
            {rightImage}
          </div>
        ) : (
          <>
            {midSection}
            {rightImage}
          </>
        )}
      </div>
      <div className="prepare-for-exams-banner-attention">
        З серпня 2025 року Cambridge English and Assessment відновив проведення
        іспитів в Україні.
        <br />
        Наразі є можливість складати міжнародні іспити Cambridge English у
        таких містах: Чернівці, Ужгород, Івано-Франківськ, Львів, Луцьк, Рівне
        та Житомир. Усі іспити проводяться у форматі Digital.
      </div>
    </div>
  );
}
