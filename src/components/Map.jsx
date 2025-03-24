import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import PropTypes from "prop-types";

/**
 * Display a leaflet map
 * @param {Object} props Component props
 * @param {lieu[]} props.lieux Array of places
 * @returns {JSX.Element} MapContainer
 */
function Map({ lieux }) {
  return (
    <MapContainer
      center={[49.253453, 4.032837]}
      zoom={12}
      style={{ height: "300px", width: "100%", marginTop: "1rem" }}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {lieux.map((lieu, index) => (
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
};

export default Map;
