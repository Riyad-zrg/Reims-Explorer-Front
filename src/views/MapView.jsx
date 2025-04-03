import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayerGroup,
  LayersControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import fetchAllLieux from "../services/api/lieux";
import fetchAllRestaurants from "../services/api/restaurants";

/**
 * Map component to display a map with markers for lieux and restaurants.
 * @returns {JSX.Element} The Map component.
 */
export default function MapView() {
  const [lieux, setLieux] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetchAllLieux()
      .then((lieuxData) => setLieux(lieuxData.member))
      .catch(console.error);
    fetchAllRestaurants()
      .then((restaurantsData) => setRestaurants(restaurantsData.member))
      .catch(console.error);
  }, []);

  return (
    <MapContainer
      center={[49.253453, 4.032837]}
      zoom={13}
      style={{ height: "100vh", width: "100vw" }}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
    </MapContainer>
  );
}
