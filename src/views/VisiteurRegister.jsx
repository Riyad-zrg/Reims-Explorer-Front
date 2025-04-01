import { useLocation } from "wouter";
import { useContext, useEffect, useState } from "react";
import { postVisiteur } from "../services/api/users.js";
import RegisterForm from "../components/visiteur/RegisterForm.jsx";
import { VisiteurContext } from "../contexts/VisiteurContext.jsx";

/**
 * Visiteur register page
 * @returns {JSX.Element} the form to register
 */
function VisiteurRegister() {
  const [visiteurData, setVisiteurData] = useState(null);
  const [, setLocation] = useLocation();
  const visiteur = useContext(VisiteurContext);

  useEffect(() => {
    if (!visiteurData) return;
    postVisiteur(visiteurData).then(() => {
      setLocation("/");
    });
  }, [visiteurData, setLocation]);

  if (visiteur.visiteurData) {
    setLocation("/");
    // should redirect to profile when implemented
  }
  return <RegisterForm onSubmit={(data) => setVisiteurData(data)} />;
}

export default VisiteurRegister;
