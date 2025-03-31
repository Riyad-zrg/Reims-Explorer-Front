import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import PropTypes from "prop-types";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet-routing-machine";

/**
 * Routing component that handles the route calculation and display
 * @param root0
 * @param root0.waypoints
 */
function Routing({ waypoints }) {
  const map = useMap();

  useEffect(() => {
    if (!waypoints || waypoints.length < 2) return undefined;

    const routingControl = L.Routing.control({
      waypoints,
      routeWhileDragging: true,
      addWaypoints: false,
      draggableWaypoints: true,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [{ color: "#3388ff", weight: 4 }],
      },
    }).addTo(map);

    /**
     *
     */
    function cleanup() {
      map.removeControl(routingControl);
    }

    return cleanup;
  }, [map, waypoints]);

  return null;
}

/**
 * Main map component
 * @param root0
 * @param root0.listLieu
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

      {listLieu.map((enseigne) => {
        const { latitude, longitude } = enseigne.lieuData;
        return (
          <Marker key={enseigne["@id"]} position={[latitude, longitude]}>
            <Popup>{enseigne.lieuData.nom}</Popup>
          </Marker>
        );
      })}

      {waypoints.length > 1 && <Routing waypoints={waypoints} />}
    </MapContainer>
  );
}

ExplorationMap.propTypes = {
  listLieu: PropTypes.array.isRequired,
};

Routing.propTypes = {
  waypoints: PropTypes.array.isRequired,
};
