import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types";

/**
 * SwipeRating component
 * @param {Object} props Component props
 * @param {number} props.rate Rating value (0-5)
 * @returns {JSX.Element} SwipeRating
 */
export default function SwipeRating({ rate }) {
  const roundedRate = Math.round(rate);
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    stars.push(
      <FontAwesomeIcon
        key={i}
        icon={faStar}
        className={i <= roundedRate ? "text-orange-500" : "text-gray-300"}
      />,
    );
  }

  return <div className="flex">{stars.map((star) => star)}</div>;
}

SwipeRating.propTypes = {
  rate: PropTypes.number.isRequired,
};
