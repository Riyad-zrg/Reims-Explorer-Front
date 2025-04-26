import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import PropTypes from "prop-types";
import "leaflet/dist/leaflet.css";

/**
 * @typedef {Object} lieu
 * @property {number} latitude - Latitude of the place.
 * @property {number} longitude - Longitude of the place.
 * @property {bool} [accesPMR] - Indicates if the place is accessible for people with reduced mobility.
 * @property {string} dateCreation - Creation date of the place in ISO 8601 format.
 * @property {string} nom - Name of the place.
 * @property {bool} [interditMineur] - Indicates if the place is forbidden for minors.
 * @property {string} [adresse] - Address of the place.
 * @property {string} [quartier] - Neighborhood of the place.
 * @property {number} nbApparition - Number of times the place appeared.
 * @property {number} nbSelection - Number of times the place was selected.
 * @property {number} nbRecherche - Number of times the place was searched.
 * @property {number} note - Rating of the place.
 * @property {string} description - Description of the place.
 * @property {number} [tarifAdulte] - Adult entry fee.
 * @property {number} [tarifEnfant] - Child entry fee.
 * @property {number} [tarifSenior] - Senior entry fee.
 * @property {number} [ageMaxGratuit] - Maximum age for free entry.
 * @property {number} [ageMinRequis] - Minimum required age.
 * @property {number} [nbPersMax] - Maximum number of people allowed.
 * @property {number} [hOuvertureM] - Morning opening hour.
 * @property {string} [hFermetureM] - Morning closing hour.
 * @property {string} [hOuvertureAM] - Afternoon opening hour.
 * @property {string} [hFermetureAM] - Afternoon closing hour.
 */

/**
 * Display a leaflet map
 * @param {Object} props Component props
 * @param {lieu[]} props.lieux Array of places
 * @param props.height
 * @returns {JSX.Element} MapContainer
 */
function Map({ lieux, height = 300 }) {
  return (
    <MapContainer
      center={[49.253453, 4.032837]}
      zoom={12}
      style={{ height: `${height}px`, width: "100%", marginTop: "1rem" }}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {Array.isArray(lieux) &&
        lieux.map((lieu, index) => (
          <Marker key={index} position={[lieu.latitude, lieu.longitude]}>
            <Popup>{lieu.nom}</Popup>
          </Marker>
        ))}
    </MapContainer>
  );
}

Map.propTypes = {
  lieux: PropTypes.arrayOf(
    PropTypes.shape({
      latitude: PropTypes.number.isRequired,
      longitude: PropTypes.number.isRequired,
      nom: PropTypes.string.isRequired,
    }),
  ).isRequired,
  height: PropTypes.number,
};

export default Map;
