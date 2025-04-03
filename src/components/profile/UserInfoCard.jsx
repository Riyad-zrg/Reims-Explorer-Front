import userLogo from "../../assets/img/default-user-logo.png";
import ProfileActions from "./ProfileActions.jsx";

/**
 * UserInfoCard Component
 *
 * Displays the user's profile information, including their avatar, name, description, and actions.
 * The component shows the user's logo, name, description, and a set of actions like editing and logging out.
 * @returns {JSX.Element} A card displaying user information and actions.
 */
function UserInfoCard() {
  return (
    <div className="bg-white p-6 rounded-lg w-full max-w-4xl dark:bg-gray-800 dark:shadow-lg shadow-none">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <img
          src={userLogo}
          alt="User Profile"
          className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-gray-600 object-cover"
        />
        <div className="text-center sm:text-left">
          <h2 className="text-black dark:text-white text-2xl sm:text-3xl font-bold mt-3 sm:mt-5">
            Nom d'utilisateur
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg sm:text-xl mt-2">
            Description
          </p>
        </div>
      </div>
      <ProfileActions />
    </div>
  );
}

export default UserInfoCard;
