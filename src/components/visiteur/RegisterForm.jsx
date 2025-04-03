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
        <div className="flex flex-col mb-4 w-full gap-1 relative">
          <label className="text-lg font-semibold text-gray-900 dark:text-white">
            Nom :
          </label>
          <input
            type="text"
            name="nom"
            required
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
        </div>
        <div className="flex flex-col mb-4 w-full gap-1 relative">
          <label className="text-lg font-semibold text-gray-900 dark:text-white">
            Prénom :
          </label>
          <input
            type="text"
            name="prenom"
            required
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
        </div>
        <div className="flex flex-col mb-4 w-full gap-1 relative">
          <label className="text-lg font-semibold text-gray-900 dark:text-white">
            Email :
          </label>
          <input
            type="email"
            name="email"
            required
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
        </div>
        <div className="flex flex-col mb-4 w-full gap-1 relative">
          <label className="text-lg font-semibold text-gray-900 dark:text-white">
            Mot de passe :
          </label>
          <input
            type="password"
            name="password"
            required
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
        </div>
        <div className="flex flex-col mb-4 w-full gap-1 relative">
          <label className="text-lg font-semibold text-gray-900 dark:text-white">
            Valider mot de passe :
          </label>
          <input
            type="password"
            name="password_bis"
            required
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
        </div>
        <div className="flex flex-row mb-4 w-full gap-1 relative items-center">
          <span className="text-sm text-gray-900 dark:text-white">
            Déjà un compte ? &nbsp;
          </span>
          <a href={loginURL()} className="text-indigo-600 dark:text-indigo-400">
            Se connecter
          </a>
        </div>
        {errorMessage && (
          <p className="text-red-500 text-sm text-center">{errorMessage}</p>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="bg-purple-700 text-white py-3 px-6 rounded-lg transition duration-300 ease-in-out mb-4 w-full sm:w-1/3 max-w-2xl border-3 border-purple-950 hover:bg-purple-900 uppercase font-bold"
        >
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
