import PropTypes from "prop-types";
import Navbar from "../home-page/Navbar.jsx";

/**
 * SwipeComplete component displays a summary of an exploration session.
 * It shows a list of liked places and provides a link to start a new exploration.
 * @component
 * @param {Object} props Component properties.
 * @param {string} props.explorationId The unique identifier of the exploration.
 * @param {Array} props.likedLieux The list of liked places, each containing an ID, name, and description.
 * @returns {JSX.Element} The rendered SwipeComplete component.
 */
export default function SwipeComplete({ explorationId, likedLieux }) {
  const validLikedLieux = Array.isArray(likedLieux) ? likedLieux : [];

  return (
    <div className="SwipeComplete">
      <Navbar />
      <div
        className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-300 dark:from-gray-800 dark:to-gray-900 flex flex-col items-center justify-center p-6
  pt-[100px] sm:pt-[30px] md:pt-[110px] lg:pt-[60px] xl:pt-[80px]"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            You've seen all the places!
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Congratulations! You have completed this exploration.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-2xl">
          <p className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Here are the places you liked:
          </p>

          <ul className="space-y-4 max-h-[500px] overflow-y-auto">
            {validLikedLieux.length > 0 ? (
              validLikedLieux.map((lieu) => (
                <li
                  key={lieu["@id"]}
                  className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-700 p-4 rounded-lg shadow-md"
                >
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                    {lieu.nom}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {lieu.description}
                  </p>
                </li>
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400">
                No liked places yet.
              </p>
            )}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <a
            href={`/exploration/${explorationId.split("/").pop()}`}
            className="text-lg font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Visit the steps of your new exploration
          </a>
        </div>
      </div>
    </div>
  );
}

SwipeComplete.propTypes = {
  explorationId: PropTypes.string.isRequired,
  likedLieux: PropTypes.arrayOf(
    PropTypes.shape({
      "@id": PropTypes.string.isRequired,
      nom: PropTypes.string.isRequired,
      description: PropTypes.string,
    }),
  ),
};

SwipeComplete.defaultProps = {
  likedLieux: [],
};
