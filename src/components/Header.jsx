import React, { useEffect, useState } from "react";
import img from "../assets/images/logo.jpg";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // change background after 50px scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-align">
        <div className="header-logo">
          <img src={img} alt="logo" />
        </div>
        <div className={`header-right ${menuOpen ? "open" : ""}`}>
          <p>Home</p>
          <p>New Products</p>
          <p>All List</p>
          <p>Contact</p>
        </div>

        {/* Toggle button (hamburger) */}
        <div className="header-toggle" onClick={toggleMenu}>
          <div className={`bar ${menuOpen ? "active" : ""}`}></div>
          <div className={`bar ${menuOpen ? "active" : ""}`}></div>
          <div className={`bar ${menuOpen ? "active" : ""}`}></div>
        </div>
      </div>
    </div>
  );
};

export default Header;
