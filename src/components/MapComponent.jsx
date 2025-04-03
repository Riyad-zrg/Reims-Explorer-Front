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
import restaurantIconUrl from "../assets/img/restaurant.png";
import { getId } from "../services/api/otherFunctions.js";

const { Overlay } = LayersControl;

const restaurantIcon = new L.Icon({
  iconUrl: restaurantIconUrl,
  iconSize: [40, 40],
  iconAnchor: [10, 40],
  popupAnchor: [10, -34],
});

/**
 * Map component to display a map with markers for lieux and restaurants.
 * @returns {JSX.Element} The Map component.
 */
export default function MapComponent() {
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
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <LayersControl position="bottomright">
        <Overlay name="🗺️ Lieux" checked={true}>
          <LayerGroup>
            {lieux.map((lieu) => (
              <Marker
                key={getId(lieu["@id"])}
                position={[lieu.latitude, lieu.longitude]}
              >
                <Popup>{lieu.nom}</Popup>
              </Marker>
            ))}
          </LayerGroup>
        </Overlay>
        <Overlay name="🍽️ Restaurants" checked={true}>
          <LayerGroup>
            {restaurants.map((restaurant) => (
              <Marker
                key={getId(restaurant["@id"])}
                position={[restaurant.latitude, restaurant.longitude]}
                icon={restaurantIcon}
              >
                <Popup>{restaurant.nom}</Popup>
              </Marker>
            ))}
          </LayerGroup>
        </Overlay>
      </LayersControl>
    </MapContainer>
  );
}
