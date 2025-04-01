import { useState, useCallback } from "react";
import "../../assets/css/RegisterForm.css";
import PropTypes from "prop-types";
import { loginURL } from "../../services/api/users.js";

/**
 * Register form to create an account
 * @param {Function} onSubmit action when form is submitted
 * @returns {JSX.Element} the register form
 */
function RegisterForm({ onSubmit }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      setIsLoading(true);

      const formData = {
        nom: event.target.nom.value,
        prenom: event.target.prenom.value,
        email: event.target.email.value,
        password: event.target.password.value,
        passwordBis: event.target.password_bis.value,
      };

      if (formData.password !== formData.passwordBis) {
        setErrorMessage(
          "Les mots de passe ne correspondent pas. Veuillez réessayer",
        );
        event.target.password.value = "";
        event.target.password_bis.value = "";
        setIsLoading(false);
        return;
      }
      setErrorMessage("");

      onSubmit(formData);
      setIsLoading(false);
      event.target.password.value = "";
      event.target.password_bis.value = "";
    },
    [onSubmit],
  );

  return (
    <section className="registerForm bg-white dark:bg-gray-900 min-h-screen">
      <div className="reimsExpl">
        <h1>Reims Explorer</h1>
        <div className={"trait"}></div>
      </div>
      <form onSubmit={handleSubmit}>
        <h2>Créez votre compte</h2>
        <div>
          <label>Nom :</label>
          <input type="text" name="nom" required />
        </div>
        <div>
          <label>Prénom :</label>
          <input type="text" name="prenom" required />
        </div>
        <div>
          <label>Email :</label>
          <input type="email" name="email" required />
        </div>
        <div>
          <label>Mot de passe :</label>
          <input type="password" name="password" required />
        </div>
        <div>
          <label>Valider mot de passe :</label>
          <input type="password" name="password_bis" required />
        </div>
        <div className="account">
          Déjà un compte ? &nbsp; <a href={loginURL()}> Se connecter</a>
        </div>
        {errorMessage && <p className={"error"}>{errorMessage}</p>}
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Création en cours..." : "Créer un compte"}
        </button>
      </form>
    </section>
  );
}
RegisterForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default RegisterForm;
