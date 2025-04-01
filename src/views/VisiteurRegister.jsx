import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { postVisiteur } from "../services/api/users.js";
import RegisterForm from "../components/visiteur/RegisterForm.jsx";

/**
 * Visiteur register page
 * @returns {JSX.Element} the form to register
 */
function VisiteurRegister() {
  const [visiteurData, setVisiteurData] = useState(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!visiteurData) return;
    postVisiteur(visiteurData).then(() => {
      setLocation(`/login`);
    });
  }, [visiteurData, setLocation]);

  return (
    <RegisterForm
      title="Ajouter un signet"
      submit="Créer"
      onSubmit={(data) => setVisiteurData(data)}
    />
  );
}

export default VisiteurRegister;
