import PropTypes from "prop-types";

/**
 * ProfileCard component
 * @param {Object} props props component's customisable properties
 * @param {number} props.number number of the card
 * @param {string} props.unit unit of the number
 * @param {string} props.text text of the card
 * @param {string} props.color color of the card
 * @returns {JSX.Element} ProfileCard component
 */
function ProfileCard({ number, unit = null, text, color }) {
  return (
    <div className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ">
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {number} {unit}
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">{text}</p>
    </div>
  );
}

ProfileCard.propTypes = {
  number: PropTypes.number.isRequired,
  unit: PropTypes.string,
  text: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default ProfileCard;
