"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showScrolledStyle = isScrolled || pathname !== "/";

  return (
    <header id="header" className={showScrolledStyle ? "scrolled" : ""}>
      <Link href="/" className="logo" style={{ display: "flex", alignItems: "center" }}>
        <Image 
          src={showScrolledStyle ? "/logo-black.svg" : "/logo-white.svg"}
          alt="Karigor Interior"
          width={140}
          height={40}
          priority
          className="nav-logo"
        />
      </Link>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>
      <nav className={menuOpen ? "open" : ""}>
        <Link href="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
        <Link href="/services" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link href="/#studio" onClick={() => setMenuOpen(false)}>Studio</Link>
        <Link href="/blogs" onClick={() => setMenuOpen(false)}>Journal</Link>
        <Link href="/contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Enquire</Link>
      </nav>
    </header>
  );
}
