import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faCalendar,
  faClock,
  faUtensils,
  faWheelchair,
} from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types";
import { useCallback, useContext, useState } from "react";
import { VisiteurContext } from "../../contexts/VisiteurContext.jsx";

/**
 * Exploration form to create an exploration
 * @param {Object} props the props
 * @param {Function} props.onSubmit action when form is submitted
 * @returns {JSX.Element} the exploration form
 */
export default function ExplorationForm({ onSubmit }) {
  const today = new Date().toISOString().split("T")[0];
  const [isLoading, setIsLoading] = useState(false);
  const visiteur = useContext(VisiteurContext).visiteurData;

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      setIsLoading(true);

      const dateExplor = new Date(event.target.dateExplor.value);
      const formattedDateExplor = new Date(
        Date.UTC(
          dateExplor.getFullYear(),
          dateExplor.getMonth(),
          dateExplor.getDate(),
          0,
          0,
          0,
          0,
        ),
      ).toISOString();

      const formData = {
        visiteur: `/api/visiteurs/${visiteur.id}`,
        dateExplor: formattedDateExplor,
        nbPers: parseInt(event.target.nbPers.value, 10),
        hDeb: parseInt(event.target.hDeb.value.split(":")[0], 10),
        hFin: parseInt(event.target.hFin.value.split(":")[0], 10),
        restauration: event.target.restauration.checked,
        PMR: event.target.PMR.checked,
      };
      onSubmit(formData);
      setIsLoading(false);
      event.target.reset();
    },
    [onSubmit, visiteur],
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mx-4 flex flex-col justify-center items-center w-full max-w-3xl"
    >
      <h2 className="text-center my-4 text-xl font-semibold text-gray-900 dark:text-white">
        Créez une exploration
      </h2>
      <div className="flex flex-col mb-4 w-full gap-1 relative">
        <label className="text-lg font-semibold text-gray-900 dark:text-white">
          Nombre de personnes :
        </label>
        <div className="flex flex-row items-center">
          <input
            type="number"
            name="nbPers"
            required
            max="20"
            min="1"
            placeholder="Nombre de personnes"
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
          <FontAwesomeIcon
            icon={faUser}
            className="absolute right-3 text-gray-900 dark:text-white"
          />
        </div>
      </div>
      <div className="flex flex-col mb-4 w-full gap-1 relative">
        <label className="text-lg font-semibold text-gray-900 dark:text-white">
          Jour de l&#39;exploration :
        </label>
        <div className="flex flex-row items-center">
          <input
            type="date"
            name="dateExplor"
            required
            min={today}
            placeholder="jj/mm/aaaa"
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
          <FontAwesomeIcon
            icon={faCalendar}
            className="absolute right-3 text-gray-900 dark:text-white"
          />
        </div>
      </div>
      <div className="flex flex-col mb-4 w-full gap-1 relative">
        <label className="text-lg font-semibold text-gray-900 dark:text-white">
          Heure de départ :
        </label>
        <div className="flex flex-row items-center">
          <input
            type="time"
            name="hDeb"
            required
            placeholder="Heure de départ"
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
          <FontAwesomeIcon
            icon={faClock}
            className="absolute right-3 text-gray-900 dark:text-white"
          />
        </div>
      </div>
      <div className="flex flex-col mb-4 w-full gap-1 relative">
        <label className="text-lg font-semibold text-gray-900 dark:text-white">
          Heure de retour :
        </label>
        <div className="flex flex-row items-center">
          <input
            type="time"
            name="hFin"
            required
            placeholder="Heure de retour"
            className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm w-full focus:outline-none focus:border-indigo-600 focus:shadow-outline-indigo"
          />
          <FontAwesomeIcon
            icon={faClock}
            className="absolute right-3 text-gray-900 dark:text-white"
          />
        </div>
      </div>
      <div className="flex flex-row mb-4 w-full gap-1 relative items-center">
        <input
          type="checkbox"
          name="restauration"
          className="form-checkbox h-5 w-5 text-indigo-600 dark:text-indigo-400"
        />
        <FontAwesomeIcon
          icon={faUtensils}
          className="ml-2 text-gray-900 dark:text-white"
        />
        <label className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
          Restauration
        </label>
      </div>
      <div className="flex flex-row mb-4 w-full gap-1 relative items-center">
        <input
          type="checkbox"
          name="PMR"
          className="form-checkbox h-5 w-5 text-indigo-600 dark:text-indigo-400"
        />
        <FontAwesomeIcon
          icon={faWheelchair}
          className="ml-2 text-gray-900 dark:text-white"
        />
        <label className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
          Accès pour mobilité réduite
        </label>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="bg-purple-700 text-white py-3 px-6 rounded-lg transition duration-300 ease-in-out mb-4 w-full sm:w-1/3 max-w-2xl border-3 border-purple-950 hover:bg-purple-900 uppercase font-bold"
      >
        {isLoading ? "Création en cours..." : "Créer"}
      </button>
    </form>
  );
}

ExplorationForm.PropTypes = {
  onSubmit: PropTypes.func.isRequired,
};
