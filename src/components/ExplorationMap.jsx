import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
/**
 *
 */
export default function ExplorationMap() {
  return (
    <MapContainer center={[49.24109599653854, 4.0616433224435315]} zoom={12}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      <Marker position={[49.24109599653854, 4.0616433224435315]}></Marker>
    </MapContainer>
  );
}
