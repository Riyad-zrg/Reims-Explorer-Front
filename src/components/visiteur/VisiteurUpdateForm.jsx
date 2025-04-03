import { useCallback } from "react";
import "../../assets/css/UpdateProfileForm.css";
import PropTypes from "prop-types";

/**
 * Convert an input date into a ISO date for the API
 * @param {string} inputDate date from input
 * @returns {string} the ISO date
 */
function formatDateForApi(inputDate) {
  return new Date(inputDate).toISOString();
}

/**
 * Convert a ISO date into a date that can be displayed in the input
 * @param {string} apiDate ISO date
 * @returns {string} the date compatible with input display
 */
function formatDateForInput(apiDate) {
  const date = new Date(apiDate);
  return date.toISOString().split("T")[0];
}

/**
 * @typedef {Object} VisiteurData
 * @property {string} email Email address
 * @property {string} nom last name
 * @property {string} prenom first name
 * @property {string} dateNais birth date ISO
 * @property {string} [paysOrigine] Country of origin
 * @property {string} [villeOrigine] City of origin
 * @property {string} [pseudo] nickname
 */
/**
 * Visiteur Update Form
 * @param {Object} props props
 * @param {VisiteurData} props.visiteurData Current visitor data
 * @param {function(Object): void} props.onSubmit Callback when form is submitted
 * @returns {JSX.Element} the form
 */
function VisiteurUpdateForm({ visiteurData, onSubmit }) {
  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const formData = {
        email: event.target.email.value,
        nom: event.target.nom.value,
        prenom: event.target.prenom.value,
        dateNais: formatDateForApi(event.target.dateNais.value),
        paysOrigine: event.target.paysOrigine.value,
        villeOrigine: event.target.villeOrigine.value,
        pseudo: event.target.pseudo.value,
      };
      onSubmit(formData);
    },
    [onSubmit],
  );

  return (
    <section className="visiteur-update dark:bg-gray-900 min-h-screen">
      <div className="reimsExpl">
        <h1>Reims Explorer</h1>
        <div className={"trait"}></div>
      </div>
      <form onSubmit={handleSubmit} className="visiteur-update-form">
        <h2>Modifier votre profil</h2>
        <div className="form-group">
          <label>Email :</label>
          <input
            type="email"
            name="email"
            defaultValue={visiteurData.email}
            required
            disabled="disabled"
          />
        </div>

        <div className="form-group">
          <label>Nom :</label>
          <input
            type="text"
            name="nom"
            defaultValue={visiteurData.nom}
            required
          />
        </div>

        <div className="form-group">
          <label>Prénom :</label>
          <input
            type="text"
            name="prenom"
            defaultValue={visiteurData.prenom}
            required
          />
        </div>

        <div className="form-group">
          <label>Date de naissance</label>
          <input
            type="date"
            name="dateNais"
            defaultValue={formatDateForInput(visiteurData.dateNais)}
          />
        </div>

        <div className="form-group">
          <label>Pays d&#39;origine</label>
          <input
            type="text"
            name="paysOrigine"
            defaultValue={visiteurData?.paysOrigine || ""}
          />
        </div>

        <div className="form-group">
          <label>Ville d&#39;origine</label>
          <input
            type="text"
            name="villeOrigine"
            defaultValue={visiteurData?.villeOrigine || ""}
          />
        </div>

        <div className="form-group">
          <label>Pseudo</label>
          <input
            type="text"
            name="pseudo"
            defaultValue={visiteurData?.pseudo || ""}
          />
        </div>

        <button type="submit">Mettre à jour</button>
      </form>
    </section>
  );
}

VisiteurUpdateForm.propTypes = {
  visiteurData: PropTypes.shape({
    nom: PropTypes.string,
    prenom: PropTypes.string,
    email: PropTypes.string,
    dateNais: PropTypes.instanceOf(Date),
    paysOrigine: PropTypes.string,
    villeOrigine: PropTypes.string,
    pseudo: PropTypes.string,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
};

VisiteurUpdateForm.defaultProps = {
  isLoading: false,
};

export default VisiteurUpdateForm;
