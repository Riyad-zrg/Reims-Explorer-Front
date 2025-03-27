import { useEffect, useState } from "react";
import fetchAllExplorations from "../services/api/explorations.js";
import ExplorationList from "../components/exploration/ExplorationList.jsx";

/**
 * Explorations component
 * @returns {JSX.Element} Explorations
 */
function Explorations() {
  const [explorationsData, setExplorationsData] = useState([]);

  // TODO: Skeleton loader
  // TODO: When we are able to connect a user, set explorationsData to the user's explorations
  // TODO: When Harish finished, add header with title

  useEffect(() => {
    fetchAllExplorations().then(setExplorationsData);
  }, [explorationsData, setExplorationsData]);

  let content;
  if (explorationsData.length === 0) {
    content = <p>Loading...</p>;
  } else if (explorationsData.member.length === 0) {
    content = <p>Vous n&apos;avez pas d&apos;explorations</p>;
  } else {
    content = <ExplorationList explorations={explorationsData.member} />;
  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      {content}
    </div>
  );
}

export default Explorations;
