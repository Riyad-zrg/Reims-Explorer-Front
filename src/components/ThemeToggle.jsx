import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

/**
 * ThemeToggle component for toggling between light and dark mode
 * @returns {JSX.Element} ThemeToggle
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState(false);

  useEffect(() => {
    if (theme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  /**
   * Change the theme
   * @returns {void}
   */
  function toggleTheme() {
    setTheme(!theme);
  }

  return (
    <button onClick={toggleTheme} className="px-4 py-2 rounded bg-bgContrast">
      {theme ? (
        <FontAwesomeIcon icon={faMoon} />
      ) : (
        <FontAwesomeIcon icon={faSun} />
      )}
    </button>
  );
}

export default ThemeToggle;
