import { MapContainer, TileLayer, Marker } from "react-leaflet";
import PropTypes from "prop-types";
import "leaflet/dist/leaflet.css";

/**
 * SwipeMap component
 * @param {Object} props Component props
 * @param {number} props.latitude Latitude of the location
 * @param {number} props.longitude Longitude of the location
 * @returns {JSX.Element} SwipeMap
 */
export default function SwipeMap({ latitude, longitude }) {
  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={13}
      className="h-full w-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[latitude, longitude]} />
    </MapContainer>
  );
}

SwipeMap.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
};
