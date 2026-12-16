"use client";
import "./styles/LessonsDescriptionContainer.css"; // Використовуємо CSS Modules
import HighlightedText from "./styledComponents/HighlightedText";
import Image from "next/image"; // Імпортуємо Image з next/image для оптимізації зображень
import HighlightedTextWithDots from "./styledComponents/HighlightedTextWithDots";
import { motion } from "framer-motion";
export default function LessonsDescriptionContainer() {
  const listOfDescriptionText = [
    <>
      <HighlightedText colorBack="#FDECB0">
        Навчання проходить у процесі спілкування,
      </HighlightedText>{" "}
      тому говорити англійською ви точно навчитесь
    </>,
    <>
      <HighlightedText colorBack="#A0BFBD80">
        Граматику та лексику вивчаємо більш практично
      </HighlightedText>{" "}
      ніж теоритично і дуууже креативно
    </>,
    <>
      Навчання супроводжується доступом до{" "}
      <HighlightedText colorBack="#FDECB0">онлайн-платформи</HighlightedText>,
      де зібрані всі матеріали та{" "}
      <HighlightedText colorBack="#FDECB0">завдання курсу</HighlightedText>
    </>,
    <>
      Використовуємо{" "}
      <HighlightedText colorBack="#AE88AD80">
        унікальні техніки запам’ятовування
      </HighlightedText>
    </>,
    <>
      <HighlightedText colorBack="#AE88AD80">Групові заняття</HighlightedText>:{" "}
      4-8 учнів
    </>,
    <>
      <HighlightedText colorBack="#FDECB0">Міні-групи</HighlightedText>: 2–3
      учні
    </>,
    <>Iндивідуальні заняття</>,
    <>
      <HighlightedText colorBack="#AE88AD80">Проводимо тести</HighlightedText>,
      щоб оцінити знання та побачити результати навчання
    </>,
    <>
      <HighlightedText colorBack="#A0BFBD80">Офлайн</HighlightedText> та{" "}
      <HighlightedText colorBack="#A0BFBD80">онлайн</HighlightedText> формати
    </>,
  ];
  return (
    <div className="home-lessons-description-container">
      <motion.div
        className="home-lessons-description-title"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        як проходять{" "}
        <HighlightedTextWithDots
          colorBackground="#BFA0BEB2"
          colorDots="#AE88AD"
          colorText="#ffffff"
          widthDots={8}
          widthBorder={3}
        >
          уроки
        </HighlightedTextWithDots>
      </motion.div>
      <div className="home-lessons-description-content">
        <motion.div
          className="home-lessons-description-text-container"
          initial={{ opacity: 0, x: -75 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {listOfDescriptionText.map((text, index) => (
            <div key={index} className="home-lessons-description-text-item">
              <div className="home-lessons-description-number">{index + 1}</div>
              <div className="home-lessons-description-text">{text}</div>
            </div>
          ))}
        </motion.div>
        <motion.div
          className="home-lessons-description-img"
          initial={{ opacity: 0, y: 75 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Image
            src="/assets/images/lessonsDescription.jpg"
            alt="Lessons Description"
            layout="responsive"
            width={500}
            height={300}
            loading="lazy"
          />
        </motion.div>
      </div>
    </div>
  );
}
