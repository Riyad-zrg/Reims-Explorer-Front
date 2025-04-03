import { useContext, useState, useEffect } from "react";
import { updateSelf } from "../services/api/users";
import VisiteurUpdateForm from "../components/visiteur/VisiteurUpdateForm";
import RedirectComponent from "../components/RedirectComponent";
import { VisiteurContext } from "../contexts/VisiteurContext.jsx";

/**
 * Visiteur edit profile's data form
 * @returns {JSX.Element} the form to register, or a redirection
 */
function VisiteurUpdate() {
  const visiteur = useContext(VisiteurContext);

  const [isLoading, setIsLoading] = useState(true);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [updateData, setUpdateData] = useState(null);
  const [message, setMessage] = useState();

  // connection verify
  useEffect(() => {
    if (!visiteur.visiteurData) {
      setIsLoading(true);
      return;
    }
    if (visiteur.visiteurData === null) {
      setMessage("Vous n'êtes pas connecté");
      setShouldRedirect(true);
    }
    setIsLoading(false);
  }, [visiteur]);

  // form management
  useEffect(() => {
    if (!visiteur || !updateData || !visiteur?.visiteurData?.id) return;

    setIsLoading(true);
    updateSelf(visiteur.visiteurData.id, updateData)
      .then(() => {
        setMessage("Modifications effectuées avec succès");
        setShouldRedirect(true);
      })
      .finally(() => setIsLoading(false));
  }, [updateData, visiteur, visiteur?.visiteurData?.id]); // Sécurisation des dépendances

  if (isLoading || !visiteur) {
    return <></>;
    // add a loader
  }

  if (!visiteur?.visiteurData) {
    return null;
  }

  return (
    <section>
      {shouldRedirect ? (
        <RedirectComponent text={message} path="/" />
      ) : (
        <VisiteurUpdateForm
          visiteurData={{
            email: visiteur.visiteurData.email,
            nom: visiteur.visiteurData.nom,
            prenom: visiteur.visiteurData.prenom,
            dateNais: visiteur.visiteurData.dateNais,
            paysOrigine: visiteur.visiteurData.paysOrigine,
            villeOrigine: visiteur.visiteurData.villeOrigine,
            pseudo: visiteur.visiteurData.pseudo,
          }}
          onSubmit={setUpdateData}
        />
      )}
    </section>
  );
}

export default VisiteurUpdate;
