import React from "react";
import PropTypes from "prop-types";
import AnimatedNumberCard from "../AnimatedNumberCard.jsx";

/**
 *
 * @param root0
 * @param root0.number
 * @param root0.text
 * @param root0.color
 */
function UserStatsCard({ number, text, color }) {
  return (
    <div className="w-full sm:w-1/2 lg:w-1/3">
      <AnimatedNumberCard number={number} text={text} color={color} />
    </div>
  );
}

UserStatsCard.propTypes = {
  number: PropTypes.number.isRequired,
  text: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default UserStatsCard;
