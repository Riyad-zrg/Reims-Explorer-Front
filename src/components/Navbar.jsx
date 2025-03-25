import { useState, useEffect } from "react";
import "../assets/css/Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-solid-svg-icons";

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
      <div className={"flex justify-center w-32 "}>
        <FontAwesomeIcon
          className="ml-50 text-white flex"
          icon={faMoon}
          size="3x"
          flip="horizontal"
        />
      </div>
      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      <div className={`menu ${isOpen ? "open" : ""}`}>
        <nav className="navigation">
          <a href="/profil">Profil</a>
          <a href="#">Expeditions</a>
          <a href="#">Notifications</a>
          <a href="#">Map</a>
          <a className="Parametre" href="#">
            Paramètre
          </a>
        </nav>

        <div className="login">
          <button>Login</button>
        </div>
      </div>
    </header>
  );
}
