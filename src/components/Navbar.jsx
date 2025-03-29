import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

/**
 *
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);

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
    <header className="fixed top-0 left-0 w-full h-20 bg-[#080c14] bg-opacity-90 flex items-center justify-between px-6 lg:px-12 z-50 caret-transparent">
      <h2 className="w-24">
        <img src="/src/assets/img/logo.png" alt="logo" className="w-full" />
      </h2>

      <div className="flex items-center gap-4 lg:hidden">
        <button
          className="text-white text-2xl mr-10 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      <nav
        className={`absolute top-0 left-0 w-full h-screen bg-black bg-opacity-95 flex flex-col items-center justify-center gap-6 text-white text-lg transition-transform ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:relative lg:flex-row lg:h-auto lg:bg-transparent lg:translate-x-0`}
      >
        <a
          href="/profile"
          className="hover:text-purple-500 transition cursor-pointer"
        >
          Profile
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Expéditions
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Notifications
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Map
        </a>
        <a href="#" className="hover:text-purple-500 transition">
          Paramètre
        </a>
        <button className="px-6 py-2 border-2 border-purple-500 text-purple-500 rounded-lg hover:bg-purple-500 hover:text-white transition">
          Login
        </button>
      </nav>

      <FontAwesomeIcon
        icon={isLightTheme ? faSun : faMoon}
        className="hidden lg:block text-white text-2xl absolute right-8"
        onClick={() => setIsLightTheme(!isLightTheme)}
      />
    </header>
  );
}
