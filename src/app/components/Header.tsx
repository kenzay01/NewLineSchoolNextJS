"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import "../styles/Header.css";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerLinks = [
    { name: "Головна", path: "/" },
    { name: "Для школярів", path: "/forSchoolchildren" },
    { name: "Для дорослих", path: "/forAdults" },
    { name: "Підготовка до Cambridge Exams", path: "/prepareForExams" },
    { name: "Підготовка до ЄВІ", path: "/prepareForEvi" },
    { name: "Розмовні клуби", path: "/ourClubs" },
    { name: "Блог", path: "/blog" },
  ];

  const isHeroPage =
    pathname === "/" || pathname === "/forSchoolchildren";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const menu = document.querySelector(".header-links");
      const hamburger = document.querySelector(".hamburger");
      if (
        isMenuOpen &&
        menu &&
        !menu.contains(event.target as Node) &&
        !hamburger?.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const goToSignup = () => {
    setIsMenuOpen(false);
    const target = document.getElementById("free-lessons");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push("/#free-lessons");
  };

  return (
    <>
      {isMenuOpen ? (
        <div
          className="header-overlay"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden
        />
      ) : null}
      <header
        className={[
          "header-container",
          isHeroPage ? "header-transparent" : "header-solid",
          isScrolled || isMenuOpen ? "header-scrolled" : "",
          isMenuOpen ? "header-menu-open" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div
          className="header-logo-container"
          onClick={() => router.push("/")}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") router.push("/");
          }}
        >
          <Image
            src="/assets/logo.png"
            alt="New Study Line"
            width={74}
            height={74}
            className="header-logo"
            priority
          />
          <img
            src="/assets/logo_title.png"
            alt=""
            className="header-logo-title"
          />
        </div>

        <button
          type="button"
          className={`hamburger ${isMenuOpen ? "open" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header-links ${isMenuOpen ? "open" : ""}`}>
          {headerLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={pathname === link.path ? "active" : ""}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button
            type="button"
            className="header-btn header-btn-mobile"
            onClick={goToSignup}
          >
            ЗАПИСАТИСЯ
          </button>
        </nav>

        <button type="button" className="header-btn header-btn-desktop" onClick={goToSignup}>
          ЗАПИСАТИСЯ
        </button>
      </header>
    </>
  );
}
