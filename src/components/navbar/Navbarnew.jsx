import React, { useState, useEffect, useRef } from "react";
import { BsList, BsXLg } from "react-icons/bs";

import "./navbar.scss";
import newlogo from "./../../../public/VK_logo.png";

const Navbarnew = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const menuRef = useRef(null);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  const handleLinkClick = (href) => {
    setActiveLink(href);
    closeMenu();
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-container" ref={menuRef}>
        {/* Logo */}
        <div className="logo">
          <a
            href="/karthik_portfolio/"
            onClick={() => handleLinkClick("#home")}
          >
            <img src={newlogo} alt="Portfolio Logo" className="logopart" />
          </a>
        </div>

        {/* Desktop & Mobile Navigation */}
        <nav className={`navigation ${isOpen ? "open" : ""}`}>
          <ul className="nav-link">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeLink === link.href ? "active" : ""}
                  onClick={() => handleLinkClick(link.href)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          {isOpen ? <BsXLg size={26} /> : <BsList size={30} />}
        </button>
      </div>
    </header>
  );
};

export default Navbarnew;
