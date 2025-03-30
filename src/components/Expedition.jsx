import "/src/assets/css/Expedition.css";
import ExplorationMap from "./ExplorationMap.jsx";

/**
 *
 */
export default function Expedition() {
  return (
    <div className="expedition-page">
      <ExplorationMap />
      <div className="content">
        <div className="title">
          <h1 className="text-center text-dark">Direction</h1>
        </div>

        <div className="trait"></div>

        <div className="steps">
          <div className="step">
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
            <div className="step-name">Home</div>
          </div>

          <div className="separator-filled-circle">
            <img
              src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
              alt="Point Icon"
            />
          </div>

          <div className="step">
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
            <div className="step-name">Basilique Saint-remi</div>
          </div>

          <div className="separator-filled-circle">
            <img
              src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
              alt="Point Icon"
            />
          </div>
          <div className="step">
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
            <div className="step-name">Cathédrale Notre-Dame</div>
          </div>

          <div className="separator-filled-circle">
            <img
              src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
              alt="Point Icon"
            />
          </div>

          <div className="step">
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
            <div className="step-name">Place royale</div>
          </div>

          <div className="separator-filled-circle">
            <img
              src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
              alt="Point Icon"
            />
          </div>

          <div className="step">
            <div className="icon">
              <div className="filled-circle">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
                  alt="Point Icon"
                />
              </div>
              <div className="location-pin">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/684/684908.png"
                  alt="Location Pin Icon"
                />
              </div>
              <div className="filled-circle">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/5870/5870675.png"
                  alt="Point Icon"
                />
              </div>
            </div>
            <div className="step-name">La porte de Mars</div>
          </div>
        </div>
      </div>
    </div>
  );
}
