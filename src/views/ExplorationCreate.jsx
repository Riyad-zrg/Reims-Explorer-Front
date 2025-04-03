import ExplorationForm from "../components/exploration/ExplorationForm.jsx";
import { useEffect, useState, useContext } from "react";
import { postExploration } from "../services/api/explorations.js";
import { useLocation } from "wouter";
import { ExplorationContext } from "../contexts/ExplorationContext.jsx";
import Navbar from "../components/home-page/Navbar.jsx";

/**
 * ExplorationCreate Component
 * @returns {JSX.Element} ExplorationCreate
 */
export default function ExplorationCreate() {
  const [explorationData, setExplorationData] = useState({});
  const [, navigate] = useLocation();
  const { setExplorationId, lieux } = useContext(ExplorationContext);

  useEffect(() => {
    setExplorationId(null);
    if (Object.keys(explorationData).length !== 0) {
      const dataWithLieux = { ...explorationData, lieux };
      postExploration(dataWithLieux).then((response) => {
        setExplorationId(response["@id"]);
        navigate("/swipe");
      });
    }
  }, [explorationData, navigate, setExplorationId, lieux]);

  return (
    <div className="create-exploration">
      <Navbar />
      <section className="bg-white dark:bg-gray-900 min-h-screen flex flex-col items-center justify-center">
        <div className="flex flex-col mt-4">
          <div className="trait mx-auto my-4 w-4/5 border-t border-gray-300 dark:border-gray-700"></div>
        </div>
        <ExplorationForm onSubmit={setExplorationData} />
      </section>
    </div>
  );
}
