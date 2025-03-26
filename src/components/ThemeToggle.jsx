import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext.jsx";

/**
 * ThemeToggle component for toggling between light and dark mode
 * @returns {JSX.Element} ThemeToggle
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-full border border-gray-300 dark:text-white focus:ring-2 focus:outline-none focus:ring-gray-200 dark:focus:ring-gray-800"
    >
      <span className="relative flex items-center justify-center w-14 h-14 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-full">
        {theme ? (
          <FontAwesomeIcon
            icon={faMoon}
            className="text-gray-400 text-3xl text-yellow-400"
          />
        ) : (
          <FontAwesomeIcon
            icon={faSun}
            className="text-gray-400 text-3xl text-yellow-300"
          />
        )}
      </span>
    </button>
  );
}

export default ThemeToggle;
