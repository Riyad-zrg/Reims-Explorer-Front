import { loginURL } from "../services/api/users.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faCalendar,
  faClock,
  faUtensils,
  faWheelchair,
} from "@fortawesome/free-solid-svg-icons";

/**
 * ExplorationCreate Component
 * @returns {JSX.Element} ExplorationCreate
 */
export default function ExplorationCreate() {
  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="bg-white dark:bg-gray-900 min-h-screen flex flex-col items-center">
      <div className="flex flex-col mt-4">
        <h1 className="text-center text-4xl font-bold text-gray-900 dark:text-white">
          Reims Explorer
        </h1>
        <div className="trait mx-auto my-4 w-4/5 border-t border-gray-300 dark:border-gray-700"></div>
      </div>
      <form
        onSubmit={() => console.log("test")}
        className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mx-4 flex flex-col justify-center items-center w-full max-w-3xl"
      >
        <h2 className="text-center my-4 text-xl font-semibold text-gray-900 dark:text-white">
          Créez votre compte
        </h2>
        <div className="flex flex-col mb-4 w-full gap-1 relative">
          <label className="text-lg font-semibold text-gray-900 dark:text-white">
            Nombre de personnes :
          </label>
          <div className="flex flex-row items-center">
            <input
              type="number"
              name="nom"
              required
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
              name="jour"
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
              name="heure_depart"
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
              name="heure_retour"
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
        <div className="flex flex-row mb-4 w-full gap-1 relative">
          <div className="flex items-center">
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
        </div>
        <div className="flex flex-row mb-4 w-full gap-1 relative">
          <div className="flex items-center">
            <input
              type="checkbox"
              name="mobilite_reduite"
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
        </div>
        <div className="account flex flex-row text-sm mb-4 text-gray-900 dark:text-white">
          Déjà un compte ? &nbsp;{" "}
          <a href={loginURL()} className="text-indigo-600 dark:text-indigo-400">
            {" "}
            Se connecter
          </a>
        </div>
      </form>
    </section>
  );
}
