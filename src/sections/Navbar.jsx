'use client';

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { navLinks } from "../constants/index.js";
import { cloudifyUrl } from "../lib/cloudify";

const NavItems = ({ onLinkClick }) => {
  return (
    <ul className="nav-ul">
      {navLinks.map(({ id, href, name }) => (
        <li key={id} className="nav-li">
          <a
            href={href}
            className="nav-li_a block w-full hover:text-white transition-colors"
            onClick={onLinkClick}
          >
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
};
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const isOpenRef = useRef(false);

  const toggleMenu = () => setIsOpen((prevIsOpen) => !prevIsOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) {
      setIsVisible(true);
    }
  }, [isOpen]);

  useEffect(() => {
    let rafId = null;
    lastScrollY.current = Math.max(0, window.scrollY);
    setIsScrolled(window.scrollY > 20);

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollY.current;

        setIsScrolled(currentY > 20);

        if (isOpenRef.current || currentY <= 24) {
          setIsVisible(true);
          lastScrollY.current = currentY;
          return;
        }

        // Ignore small trackpad/touch micro-jitter before toggling visibility
        if (Math.abs(delta) < 6) {
          return;
        }

        if (delta > 0 && currentY > 80) {
          setIsVisible(false);
        } else if (delta < 0) {
          setIsVisible(true);
        }

        lastScrollY.current = currentY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out will-change-transform ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      } ${
        isScrolled
          ? "bg-black/85 backdrop-blur-md border-b border-black-300/80 shadow-lg shadow-black/40"
          : "bg-black/75 backdrop-blur-sm border-b border-black-300/40"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between py-3 sm:py-4 mx-auto c-space">
          <Link
            href="/"
            className="text-neutral-400 hover:text-white font-bold text-xl transition-colors shrink-0"
          >
            <Image
              src={cloudifyUrl("/assets/FAIZI_LOGO.webp")}
              alt="Faizi logo"
              width={64}
              height={64}
              priority
              sizes="(max-width: 640px) 40px, (max-width: 768px) 48px, 64px"
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg transition-transform duration-300 hover:scale-105 hover:-rotate-3 object-contain"
            />
          </Link>
          <button
            onClick={toggleMenu}
            className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex items-center justify-center p-2 -mr-2 rounded-lg active:bg-black-300"
            aria-label="toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <nav className="sm:flex hidden">
            <NavItems />
          </nav>
        </div>
      </div>
      <div className={`nav-sidebar ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}>
        <nav className="p-5">
          <NavItems onLinkClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
