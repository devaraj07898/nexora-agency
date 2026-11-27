"use client";

import { useState } from "react";

export default function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

return (
<nav className="navbar">
<h2>NEXORA<span>.</span></h2>

  <button
    className="menu-btn"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>

  <div className={menuOpen ? "nav-links active" : "nav-links"}>
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#work" onClick={() => setMenuOpen(false)}>Our Work</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
  </div>
</nav>

);
}