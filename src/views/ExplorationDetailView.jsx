import { useLocation, useParams } from "wouter";
import { useEffect, useState } from "react";
import { getExplorationDetails } from "../services/api/explorations.js";
import Loading from "../components/Loading.jsx";

/**
 *
 */
export default function ExplorationDetailView() {
  const { id } = useParams();
  const [exploration, setExploration] = useState(null);
  const [setLocation] = useLocation();

  useEffect(() => {
    getExplorationDetails(id).then((data) => {
      setExploration(data);
    });
  }, [id, setLocation]);
  return (
    <div className="ExplorationDetailView">
      {exploration === null ? <Loading /> : <div>{}</div>}
    </div>
  );
}
