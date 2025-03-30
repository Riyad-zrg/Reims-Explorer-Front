import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import {
  getEnseigneDetails,
  getExplorationDetails,
  getLieuDetails,
} from "../services/api/explorations.js";
import Loading from "../components/Loading.jsx";

/**
 *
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
        <Loading />
      ) : (
        <div>
          <h2>Enseignes</h2>
          <ul>
            {listLieu.map((enseigne) => (
              <li key={enseigne["@id"]}>
                <strong>{enseigne.lieuData.nom}</strong>
                <ul>
                  <li>Adresse: {enseigne.lieuData.adresse}</li>
                  <li>Code postal: {enseigne.lieuData.quartier}</li>
                  <li>Ville: {enseigne.lieuData.description}</li>
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
