import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import {
  getEnseigneDetails,
  getExplorationDetails,
  getLieuDetails,
} from "../services/api/explorations.js";
import Loading from "../components/Loading.jsx";
import ExplorationDetail from "../components/exploration/ExplorationDetail.jsx";

/**
 * ExplorationDetailView Component
 *
 * This component retrieves and displays details of an exploration.
 * It fetches exploration data, retrieves associated enseignes,
 * and then fetches location details for each enseigne.
 * @returns {JSX.Element} The ExplorationDetailView component
 */
export default function ExplorationDetailView() {
  const { id } = useParams();
  const [exploration, setExploration] = useState(null);
  const [listLieu, setListLieu] = useState([]);
  const [setLocation] = useLocation();

  useEffect(() => {
    getExplorationDetails(id)
      .then((data) => {
        setExploration(data);
        const enseigneIds = data.enseigne.map((url) => url.split("/").pop());
        return Promise.all(
          enseigneIds.map((enseigneId) => getEnseigneDetails(enseigneId)),
        );
      })
      .then((enseignesData) => {
        return Promise.all(
          enseignesData.map((enseigne) => {
            const lieuId = enseigne.lieu.split("/").pop();
            return getLieuDetails(lieuId).then((lieuData) => ({
              ...enseigne,
              lieuData,
            }));
          }),
        );
      })
      .then((enseignesAvecLieu) => {
        setListLieu(enseignesAvecLieu);
      });
  }, [id, setLocation]);

  return (
    <div className="ExplorationDetailView">
      {exploration === null ? (
        <div className="flex items-center justify-center min-h-screen">
          <Loading />
        </div>
      ) : (
        <ExplorationDetail listLieu={listLieu} />
      )}
    </div>
  );
}
