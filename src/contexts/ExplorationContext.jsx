import { createContext, useState } from "react";
import PropTypes from "prop-types";

// eslint-disable-next-line react-refresh/only-export-components -- this is the way we learned
export const ExplorationContext = createContext();

/**
 * Provides the exploration ID
 * @param {JSX.Element} children the children elements
 * @returns {JSX.Element} Exploration Provider and children
 */
export function ExplorationProvider({ children }) {
  const [explorationId, setExplorationId] = useState(null);
  const [lieux, setLieux] = useState([]);

  return (
    <ExplorationContext.Provider
      value={{ explorationId, setExplorationId, lieux, setLieux }}
    >
      {children}
    </ExplorationContext.Provider>
  );
}

ExplorationProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
