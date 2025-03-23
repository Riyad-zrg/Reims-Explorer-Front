import { useState, useEffect } from "react";
import "../assets/css/Navbar.css";

/**
 *
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    /**
     *
     */
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header>
      <h2 className="logo">
        <img src="/src/assets/img/logo.png" alt="logo" />
      </h2>

      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      <div className={`menu ${isOpen ? "open" : ""}`}>
        <nav className="navigation">
          <a href="/profil">Profil</a>
          <a href="#">Expeditions</a>
          <a href="#">Notifications</a>
          <a href="#">Map</a>
          <a href="#">Paramètre</a>
        </nav>

        <div className="login">
          <button>Login</button>
        </div>
      </div>
    </header>
  );
}
