import userLogo from "../../assets/img/default-user-logo.png";
import ProfileActions from "./ProfileActions.jsx";
import PropTypes from "prop-types";

/**
 *
 * @param root0
 * @param root0.profile
 * @param root0.onLogoutClick
 * @param root0.onProfileUpdate
 */
function UserInfoCard({ profile, onLogoutClick, onProfileUpdate }) {
  return (
    <div className="bg-white p-6 rounded-lg w-full max-w-4xl dark:bg-gray-800 dark:shadow-lg shadow-none">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <img
          src={profile.avatar || userLogo}
          alt="User Profile"
          className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-gray-600 object-cover"
        />
        <div className="text-center sm:text-left">
          <h2 className="text-black dark:text-white text-2xl sm:text-3xl font-bold mt-3 sm:mt-5">
            {profile.pseudo}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg sm:text-xl mt-2">
            {profile.description}
          </p>
        </div>
      </div>
      <ProfileActions
        profile={profile}
        onLogoutClick={onLogoutClick}
        onProfileUpdate={onProfileUpdate}
      />
    </div>
  );
}

UserInfoCard.propTypes = {
  profile: PropTypes.shape({
    avatar: PropTypes.string,
    pseudo: PropTypes.string.isRequired,
    description: PropTypes.string,
  }).isRequired,
  onLogoutClick: PropTypes.func.isRequired,
  onProfileUpdate: PropTypes.func.isRequired,
};

export default UserInfoCard;
