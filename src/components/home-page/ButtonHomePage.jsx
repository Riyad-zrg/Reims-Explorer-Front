import { Link } from "wouter";
import PropTypes from "prop-types";

/**
 * ButtonHomePage Component
 * @param {Object} props The props object
 * @param {string} props.text Button text
 * @param {string} props.to Link URL
 * @returns {JSX.Element} A button that links to a specified URL.
 */
export default function ButtonHomePage({ text = "button", to = "#" }) {
  return (
    <Link
      to={to}
      className="text-decoration-none inline-block font-bold text-indigo-500 text-2xl md:text-4xl border-4 border-indigo-500 py-4 mx-10 md:mx-50 rounded-full transition duration-500 bg-stone-800/40 hover:bg-stone-800/80"
    >
      {text}
    </Link>
  );
}

ButtonHomePage.propTypes = {
  text: PropTypes.string,
  to: PropTypes.string,
};
