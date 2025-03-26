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
      className="px-4 py-2 rounded bg-bgContrast bg-red-400 dark:bg-red-900"
    >
      {theme ? (
        <FontAwesomeIcon icon={faMoon} />
      ) : (
        <FontAwesomeIcon icon={faSun} />
      )}
    </button>
  );
}

export default ThemeToggle;
