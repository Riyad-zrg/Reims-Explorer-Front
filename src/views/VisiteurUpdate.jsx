import { useContext, useState, useEffect } from "react";
import { updateSelf } from "../services/api/users";
import VisiteurUpdateForm from "../components/visiteur/VisiteurUpdateForm";
import { VisiteurContext } from "../contexts/VisiteurContext.jsx";

/**
 * Visiteur edit profile's data form
 * @returns {JSX.Element} the form to edit his data
 */
function VisiteurUpdate() {
  const visiteur = useContext(VisiteurContext);

  const [isLoading, setIsLoading] = useState(true);
  const [updateData, setUpdateData] = useState(null);

  // connection verify
  useEffect(() => {
    if (!visiteur.visiteurData) {
      setIsLoading(true);
      return;
    }
    setIsLoading(false);
  }, [visiteur]);

  // form management
  useEffect(() => {
    if (!visiteur || !updateData || !visiteur?.visiteurData?.id) return;

    setIsLoading(true);
    updateSelf(visiteur.visiteurData.id, updateData).finally(() =>
      setIsLoading(false),
    );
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
    </section>
  );
}

export default VisiteurUpdate;
