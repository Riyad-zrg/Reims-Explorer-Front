import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "/src/assets/css/Expedition.css";
import PropTypes from "prop-types";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet-routing-machine";

/**
 * Creates a custom icon for map markers.
 * @param {number} index The index of the point in the list of waypoints.
 * @param {number} total The total number of waypoints.
 * @returns {L.DivIcon} - A custom Leaflet div icon.
 */
function createCustomIcon(index, total) {
  return L.divIcon({
    html: `
      <div class="custom-marker">
        ${index + 1}
      </div>
    `,
    className: "custom-marker-container",
    iconSize: [24, 24 + (index < total - 1 ? 16 : 0)],
  });
}

/**
 * Component that manages route plotting between multiple waypoints.
 * @param {Object} props Component properties.
 * @param {L.LatLng[]} props.waypoints List of waypoints for the route.
 * @param {Object[]} props.listLieu List of locations containing additional information.
 * @returns {null} - Does not return any JSX, as it directly interacts with the map.
 */
function Routing({ waypoints, listLieu }) {
  const map = useMap();

  useEffect(() => {
    if (!waypoints || waypoints.length < 2) return null;

    const routingControl = L.Routing.control({
      waypoints,
      routeWhileDragging: true,
      addWaypoints: false,
      draggableWaypoints: true,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [
          {
            color: "#3388ff",
            weight: 6,
            opacity: 0.8,
          },
        ],
      },
      createMarker(i, waypoint, n) {
        return L.marker(waypoint.latLng, {
          icon: createCustomIcon(i, n),
          title: listLieu[i]?.lieuData?.nom || `Point ${i + 1}`,
        }).bindTooltip(listLieu[i]?.lieuData?.nom || `Point ${i + 1}`, {
          permanent: true,
          offset: [10, 0],
          className: "custom-tooltip",
        });
      },
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [map, waypoints, listLieu]);

  return null;
}

/**
 * Main map component displaying locations and routes.
 * @param {Object} props Component properties.
 * @param {Object[]} props.listLieu List of locations with latitude and longitude.
 * @returns {JSX.Element} - A map with markers and a routing layer.
 */
export default function ExplorationMap({ listLieu }) {
  const waypoints = listLieu.map((enseigne) =>
    L.latLng(enseigne.lieuData.latitude, enseigne.lieuData.longitude),
  );

  return (
    <MapContainer center={[49.24109599653854, 4.0616433224435315]} zoom={12}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {waypoints.length > 1 && (
        <Routing waypoints={waypoints} listLieu={listLieu} />
      )}

      {listLieu.map((enseigne) => {
        const { latitude, longitude } = enseigne.lieuData;
        return (
          <Marker
            key={enseigne["@id"]}
            position={[latitude, longitude]}
            opacity={0}
          >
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

Routing.propTypes = {
  waypoints: PropTypes.array.isRequired,
  listLieu: PropTypes.array.isRequired,
};
