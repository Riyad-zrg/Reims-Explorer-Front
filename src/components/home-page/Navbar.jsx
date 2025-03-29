import { useState, useEffect } from "react";
import "/src/assets/css/Navbar.css";
import Explorations from "../../views/Explorations.jsx";
import { Link } from "wouter";
import ThemeToggle from "../ThemeToggle.jsx";

/**
 * Navbar Component
 *
 * Displays a responsive navigation bar with a logo, menu links, and a login button.
 * The menu toggles open/closed on small screens and closes automatically on resize if the screen width is 1024px or more.
 * @returns {JSX.Element} A header containing the navigation menu.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    /**
     * Handles window resize event.
     * Closes the menu if the screen width is 1024px or more.
     * @returns {void} This function does not return anything.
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
        <img src="src/assets/img/logo.png" alt="logo" />
      </h2>

      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      <div className={`menu ${isOpen ? "open" : ""}`}>
        <nav className="navigation">
          <Link to="#">Profil</Link>
          <Link to="/exploration">Explorations</Link>
          <Link to="#">Notifications</Link>
          <Link to="#">Map</Link>
          <Link to="#">Paramètre</Link>
        </nav>

        <div className="login">
          <button>Login</button>
        </div>
      </div>
    </header>
  );
}
