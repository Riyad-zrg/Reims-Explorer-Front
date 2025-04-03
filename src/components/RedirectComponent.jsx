import PropTypes from "prop-types";
import { useLocation } from "wouter";
import { useEffect } from "react";

/**
 * Inform the user that he is getting redirected
 * @param {Object} props Component props
 * @param {string} props.text The message to display before redirection
 * @param {string} props.path The target path to redirect to
 * @returns {JSX.Element} the redirection page
 */
function RedirectComponent({ text = "Redirection", path }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setTimeout(() => {
      setLocation(path);
    }, 3000);
  }, [path, setLocation]);

  return (
    <div className="flex flex-col items-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-center p-8 min-h-screen w-full">
      <h1 className="mb-4 text-4xl font-bold">Reims Explorer</h1>
      <div className="w-full border-t border-gray-300 dark:border-gray-700 mb-4 lg:mb-12"></div>
      <div className="flex flex-col justify-center items-center text-lg gap-2 h-full">
        <div className="text-lg font-semibold text-gray-900 dark:text-white">
          {text}
        </div>
        <div className="text-lg font-semibold text-gray-900 dark:text-white">
          Redirection en cours...
        </div>
      </div>
    </div>
  );
}

RedirectComponent.propTypes = {
  text: PropTypes.string,
  path: PropTypes.string,
};

export default RedirectComponent;
