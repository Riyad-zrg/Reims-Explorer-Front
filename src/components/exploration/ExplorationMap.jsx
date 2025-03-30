import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import PropTypes from "prop-types";
/**
 *
 * @param root0
 * @param root0.listLieu
 */
export default function ExplorationMap({ listLieu }) {
  return (
    <MapContainer
      center={[49.24109599653854, 4.0616433224435315]}
      zoom={12}
      style={{ height: "100vh" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {listLieu.map((enseigne) => {
        const { latitude, longitude } = enseigne.lieuData;
        console.log(latitude, longitude);
        return (
          <Marker key={enseigne["@id"]} position={[latitude, longitude]}>
            <Popup>{enseigne.lieuData.nom}</Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
ExplorationMap.propTypes = {
  listLieu: PropTypes.array.isRequired,
};
