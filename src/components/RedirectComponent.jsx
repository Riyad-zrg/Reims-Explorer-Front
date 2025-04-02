import PropTypes from "prop-types";
import { useLocation } from "wouter";
import { useEffect } from "react";
import "../assets/css/RedirectComponent.css";

/**
 * Inform the user that he is getting redirected
 * @param {Object} props Component props
 * @param {string} props.path The target path to redirect to
 * @returns {JSX.Element} the redirection page
 */
function RedirectComponent({ path }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setTimeout(() => {
      setLocation(path);
    }, 3000);
  }, [path, setLocation]);

  return (
    <div className="redirect  dark:bg-gray-900 min-h-screen">
      <h1>Reims Explorer</h1>
      <div className="trait"></div>
      <div className="message">
        <div>Redirection en cours...</div>
      </div>
    </div>
  );
}

RedirectComponent.propTypes = {
  path: PropTypes.string,
};

export default RedirectComponent;
