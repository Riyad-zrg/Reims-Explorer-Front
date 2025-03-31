import { createContext, useEffect, useState } from "react";
import { getMyAccount } from "../services/api/users.js";
import PropTypes from "prop-types";

// eslint-disable-next-line react-refresh/only-export-components -- this is the way we learned
export const VisiteurContext = createContext({});

/**
 * Provides the visiteur data if logged in
 * @param {JSX.Element} children the children elements
 * @returns {JSX.Element} Visiteur Provider and children
 */
export function VisiteurProvider({ children }) {
  const [visiteurData, setVisiteurData] = useState();

  useEffect(() => {
    getMyAccount()
      .then((data) => {
        setVisiteurData(data);
      })
      .catch(() => {
        setVisiteurData(null);
      });
  }, []);

  return (
    <VisiteurContext.Provider value={{ visiteurData }}>
      {children}
    </VisiteurContext.Provider>
  );
}
VisiteurProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
