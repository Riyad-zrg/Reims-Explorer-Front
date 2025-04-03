import { useContext, useEffect, useState } from "react";
import { postVisiteur } from "../services/api/users.js";
import RegisterForm from "../components/visiteur/RegisterForm.jsx";
import { VisiteurContext } from "../contexts/VisiteurContext.jsx";
import RedirectComponent from "../components/RedirectComponent.jsx";

/**
 * Visiteur register page
 * @returns {JSX.Element} the form to edit his data, or a redirection
 */
function VisiteurRegister() {
  const [visiteurData, setVisiteurData] = useState(null);
  const visiteur = useContext(VisiteurContext);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  // visiteur context, if not null redirect to /
  useEffect(() => {
    if (visiteur.visiteurData) {
      setMessage("Vous êtes déjà connecté");
      setShouldRedirect(true);
      setIsLoading(false); // !!!! order matters
    } else if (visiteur.visiteurData === null) {
      setIsLoading(false);
    }
  }, [visiteur]);

  // after creating account, redirect to /
  useEffect(() => {
    if (visiteurData && !visiteur?.visiteurData) {
      setIsLoading(true);
      postVisiteur(visiteurData)
        .then(() => {
          setMessage("Compte créé avec succès");
          setShouldRedirect(true);
        })
        .finally(() => setIsLoading(false));
    }
  }, [visiteurData, visiteur]);

  if (isLoading) {
    return <></>;
    // add a loader
  }

  return (
    <section className="bg-white dark:bg-gray-900 min-h-screen flex flex-col items-center">
      {shouldRedirect ? (
        <RedirectComponent text={message} path="/" />
      ) : (
        <RegisterForm onSubmit={(data) => setVisiteurData(data)} />
      )}
    </section>
  );
}

export default VisiteurRegister;
