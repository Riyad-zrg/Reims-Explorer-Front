import MapComponent from "../components/MapComponent.jsx";
import Navbar from "../components/home-page/Navbar.jsx";

/**
 * MapView component to display the map and navbar.
 * @returns {JSX.Element} The MapView component.
 */
export default function MapView() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <MapComponent />
    </div>
  );
}
