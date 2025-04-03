import ExplorationItem from "./ExplorationItem.jsx";
import PropTypes from "prop-types";
import { getId } from "../../services/api/otherFunctions.js";

/**
 * ExplorationList component
 * @param {Object} props props object
 * @param {Exploration[]} props.explorations list of explorations
 * @returns {JSXElement} ExplorationList
 */
function ExplorationList({ explorations }) {
  // TODO: Add skeleton loader

  return (
    <div className="flex flex-col divide-y divide-gray-200 gap-2">
      {explorations.map((exploration, index) => (
        <ExplorationItem
          key={getId(exploration["@id"])}
          exploration={exploration}
          index={index + 1}
        />
      ))}
    </div>
  );
}

ExplorationList.propTypes = {
  explorations: PropTypes.arrayOf(
    PropTypes.shape({
      "@id": PropTypes.string.isRequired,
      dateExplor: PropTypes.string.isRequired,
      visiteur: PropTypes.string.isRequired,
      enseigne: PropTypes.array.isRequired,
      nbKm: PropTypes.number,
      hDeb: PropTypes.number.isRequired,
      hFin: PropTypes.number.isRequired,
      nbPers: PropTypes.number.isRequired,
      restauration: PropTypes.bool.isRequired,
      PMR: PropTypes.bool.isRequired,
    }),
  ).isRequired,
};

export default ExplorationList;
