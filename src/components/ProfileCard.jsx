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
    <div className="card ">
      <h5 className="card__number">
        {number} {unit}
      </h5>
      <p className="card__text">{text}</p>
    </div>
  );
}

export default ProfileCard;
