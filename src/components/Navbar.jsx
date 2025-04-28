import { useState, useEffect } from "react";
import { Link } from "wouter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

/**
 * Navbar Component
 *
 * Displays a responsive navigation bar with a logo, menu links, login button, and theme toggle button.
 * The menu toggles open/closed on small screens and closes automatically on resize if the screen width is 1024px or more.
 * @returns {JSX.Element} A header containing the navigation menu and theme toggle.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // State to control menu open/close
  const { theme, toggleTheme } = useContext(ThemeContext); // Context for theme toggle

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
    <header
      className={`fixed top-0 left-0 w-full ${
        theme ? "bg-black/50 text-white" : "bg-white text-black shadow-lg"
      } flex items-center z-50 backdrop-blur-sm justify-between px-5 transition-colors duration-300`}
    >
      <Link to="/">
        <img
          src="/src/assets/img/logo.png"
          alt="logo"
          className="w-24 h-auto"
        />
      </Link>

      <div
        className={`flex items-center flex-1 justify-center ${
          isOpen
            ? "flex flex-col absolute bg-black/95 w-full h-screen top-0 left-0 justify-center items-center backdrop-blur-md gap-6"
            : "hidden lg:flex lg:flex-row lg:gap-0"
        }`}
      >
        <nav
          className={`flex ${
            isOpen
              ? "flex-col items-center gap-6 text-xl"
              : "flex-row m-auto gap-7 text-lg"
          }`}
        >
          <Link
            to="/profile"
            className="relative font-black uppercase hover:text-indigo-500"
          >
            Profil
          </Link>
          <Link
            to="/exploration"
            className="relative font-black uppercase hover:text-indigo-500"
          >
            Explorations
          </Link>
          <Link
            to="#"
            className="relative font-black uppercase hover:text-indigo-500"
          >
            Notifications
          </Link>
          <Link
            to="#"
            className="relative font-black uppercase hover:text-indigo-500"
          >
            Map
          </Link>
          <Link
            to="#"
            className="relative font-black uppercase hover:text-indigo-500"
          >
            Paramètre
          </Link>
        </nav>
        {isOpen && (
          <button className="w-32 h-12 bg-transparent border-4 border-indigo-500 outline-none rounded-md cursor-pointer text-xl text-indigo-500 font-bold transition duration-500 hover:bg-black/40 mt-6 lg:mt-0">
            Login
          </button>
        )}
      </div>

      <div className="flex flex-row justify-between items-center gap-4">
        <button
          className="block text-2xl z-10 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        {!isOpen && (
          <button className="w-32 h-12 bg-transparent hidden lg:inline border-4 border-indigo-500 outline-none rounded-md cursor-pointer text-xl text-indigo-500 font-bold transition duration-500 hover:bg-black/40">
            Login
          </button>
        )}

        <button
          onClick={toggleTheme}
          className="text-2xl transition-transform duration-300 hover:scale-110"
        >
          <FontAwesomeIcon icon={theme ? faMoon : faSun} />
        </button>
      </div>
    </header>
  );
}
