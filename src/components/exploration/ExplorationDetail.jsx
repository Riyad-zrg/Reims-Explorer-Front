import PropTypes from "prop-types";
import ExplorationMap from "./ExplorationMap.jsx";
import "/src/assets/css/Expedition.css";
import Loading from "../Loading.jsx";
import Navbar from "../home-page/Navbar.jsx";

/**
 *
 * @param root0
 * @param root0.listLieu
 */
export default function ExplorationDetail({ listLieu }) {
  return (
    <div className="exploration-page">
      <Navbar />

      <ExplorationMap listLieu={listLieu} />
      <div className="exploration-content">
        <div className="title">
          <h1 className="text-center text-dark">Direction</h1>
        </div>

        <div className="trait"></div>

        <div className="steps">
          {listLieu.length === 0 ? (
            <Loading />
          ) : (
            listLieu.map((enseigne) => (
              <div key={enseigne["@id"]} className="step">
                <div className="icon">
                  <div className="filled-circle">
                    <img
                      src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
                      alt="Point Icon"
                    />
                  </div>
                  <div className="circle">
                    <img
                      src="https://cdn-icons-png.flaticon.com/128/808/808569.png"
                      alt="Dash Icon"
                    />
                  </div>
                  <div className="filled-circle">
                    <img
                      src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
                      alt="Point Icon"
                    />
                  </div>
                </div>
                <div className="step-name">{enseigne.lieuData.nom}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

ExplorationDetail.propTypes = {
  listLieu: PropTypes.array.isRequired,
};
