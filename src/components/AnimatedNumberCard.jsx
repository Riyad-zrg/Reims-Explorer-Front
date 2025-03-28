import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import colorVariants from "../data/colorAnimatedNumberCard";

/**
 * AnimatedNumberCard component
 * @param {Object} props props component's customisable properties
 * @param {number} props.number number of the card
 * @param {string} props.unit unit of the number
 * @param {string} props.text text of the card
 * @param {string} props.color color of the card
 * @returns {JSX.Element} AnimatedNumberCard component
 */
function AnimatedNumberCard({ number, unit = null, text, color }) {
  const colorClass = colorVariants[color] || colorVariants.blue; // Default to blue if color not found
  const [currentNumber, setCurrentNumber] = useState(0);

  useEffect(() => {
    const duration = 600; // milliseconds
    const increment = number / (duration / 10); // Calculate increment based on duration
    let start = 0;

    /**
     * Animate the card number
     * @returns {void}
     */
    function animateCard() {
      start += increment;
      setCurrentNumber(() => (start >= number ? number : Math.ceil(start)));
      if (start < number) {
        setTimeout(animateCard, 10);
      }
    }

    animateCard();
  }, [number]);

  return (
    <div
      className={`block  p-2 ${colorClass.bg} ${colorClass.border} rounded-lg shadow-sm`}
      style={{ padding: "14px", width: "250px" }}
    >
      <h4
        className={`mb-2 text-4xl text-center font-bold tracking-tight ${colorClass.text}`}
      >
        {currentNumber} {unit}
      </h4>
      <p className={`font-normal text-center ${colorClass.text}`}>{text}</p>
    </div>
  );
}

AnimatedNumberCard.propTypes = {
  number: PropTypes.number.isRequired,
  unit: PropTypes.string,
  text: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default AnimatedNumberCard;
