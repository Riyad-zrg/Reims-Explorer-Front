import { useState, useEffect } from "react";
import { Link } from "wouter";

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
    <header className="fixed top-0 left-0 w-full bg-black/50 flex items-center z-50 backdrop-blur-sm justify-between px-5">
      <Link to="/">
        <img
          src="/src/assets/img/logo.png"
          alt="logo"
          className="w-24 h-auto"
        />
      </Link>

      <div
        className={`flex items-center flex-1 justify-center ${isOpen ? "flex flex-col absolute bg-black/95 w-full h-screen top-0 left-0 justify-center items-center backdrop-blur-md gap-6" : "hidden lg:flex lg:flex-row lg:gap-0"}`}
      >
        <nav
          className={`flex ${isOpen ? "flex-col items-center gap-6 text-xl" : "flex-row m-auto gap-7 text-lg"}`}
        >
          <Link
            to="#"
            className="relative text-white font-black uppercase hover:after:scale-x-100 after:content-[''] after:absolute after:left-0 after:w-full after:h-0.5 after:bg-indigo-500 after:rounded after:bottom-[-6px] after:origin-right after:scale-x-0 after:transition-transform after:duration-500"
          >
            Profil
          </Link>
          <Link
            to="/exploration"
            className="relative text-white font-black uppercase hover:after:scale-x-100 after:content-[''] after:absolute after:left-0 after:w-full after:h-0.5 after:bg-indigo-500 after:rounded after:bottom-[-6px] after:origin-right after:scale-x-0 after:transition-transform after:duration-500"
          >
            Explorations
          </Link>
          <Link
            to="#"
            className="relative text-white font-black uppercase hover:after:scale-x-100 after:content-[''] after:absolute after:left-0 after:w-full after:h-0.5 after:bg-indigo-500 after:rounded after:bottom-[-6px] after:origin-right after:scale-x-0 after:transition-transform after:duration-500"
          >
            Notifications
          </Link>
          <Link
            to="/map"
            className="relative text-white font-black uppercase hover:after:scale-x-100 after:content-[''] after:absolute after:left-0 after:w-full after:h-0.5 after:bg-indigo-500 after:rounded after:bottom-[-6px] after:origin-right after:scale-x-0 after:transition-transform after:duration-500"
          >
            Map
          </Link>
          <Link
            to="#"
            className="relative text-white font-black uppercase hover:after:scale-x-100 after:content-[''] after:absolute after:left-0 after:w-full after:h-0.5 after:bg-indigo-500 after:rounded after:bottom-[-6px] after:origin-right after:scale-x-0 after:transition-transform after:duration-500"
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
      <div className="flex flex-row justify-between items-center gap-2">
        <button
          className="block text-2xl text-white z-10 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
        {!isOpen && (
          <button className="w-32 h-12 bg-transparent hidden lg:inline border-4 border-indigo-500 outline-none rounded-md cursor-pointer text-xl text-indigo-500 font-bold transition duration-500 hover:bg-black/40">
            Login
          </button>
        )}
      </div>
    </header>
  );
}
