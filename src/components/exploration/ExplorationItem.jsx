import {
  faMap,
  faAngleRight,
  faUtensils,
  faWheelchair,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PropTypes from "prop-types";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { useLocation } from "wouter";
import { getId } from "../../services/api/explorations.js";

/**
 * @typedef {Object} Exploration
 * @property {string} id - Unique identifier for the exploration.
 * @property {string} dateExplor - Date of the exploration in ISO 8601 format.
 * @property {string} visiteur - Name of the visitor.
 * @property {Array} enseigne - List of signs or markers encountered during the exploration.
 * @property {number} [nbKm] - Number of kilometers covered during the exploration.
 * @property {number} hDeb - Start time of the exploration in hours.
 * @property {number} hFin - End time of the exploration in hours.
 * @property {number} nbPers - Number of people participating in the exploration.
 * @property {boolean} restauration - Indicates if there was a meal or food service during the exploration.
 * @property {boolean} PMR - Indicates if the exploration is accessible for people with reduced mobility.
 */

/**
 * ExplorationItem component
 * @param  {Object} props props object
 * @param {Exploration} props.exploration exploration object
 * @param {number} props.index index of exploration
 * @returns {JSXElement} ExplorationItem
 */
function ExplorationItem({ exploration, index }) {
  const [location, navigate] = useLocation();
  const dateExplor = exploration.dateExplor
    ? format(parseISO(exploration.dateExplor), "EEE dd MMM yy", {
        locale: fr,
      })
    : "Date non définie";

  // TODO: Add skeleton loader

  return (
    <div className="flex justify-between items-center gap-3">
      <div className="flex flex-row items-center gap-3">
        <FontAwesomeIcon icon={faMap} className="text-3xl" />
        <div className="flex flex-col">
          <span className="text-gray-800 text-sm font-bold">
            Exploration N°{index}
          </span>
          <span className="text-gray-300 text-xs">
            {dateExplor} • {exploration.hDeb}:00 - {exploration.hFin}:00 •{" "}
            {exploration.nbPers} personnes{" "}
            {(exploration.restauration || exploration.PMR) && "• "}
            {exploration.restauration && <FontAwesomeIcon icon={faUtensils} />}
            {exploration.PMR && <FontAwesomeIcon icon={faWheelchair} />}
          </span>
        </div>
      </div>
      <FontAwesomeIcon
        icon={faAngleRight}
        onClick={() => navigate(`exploration/${getId(exploration["@id"])}`)}
      />
    </div>
  );
}

ExplorationItem.propTypes = {
  exploration: PropTypes.shape({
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
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default ExplorationItem;
