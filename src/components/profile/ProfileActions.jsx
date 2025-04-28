import React, { useState } from "react";
import ProfileEdit from "./ProfileEdit.jsx";
import PropTypes from "prop-types";
import { updateProfile } from "../../services/api/profile.js";
import { logoutURL, loginURL } from "../../services/api/users.js";

/**
 * ProfileActions Component
 *
 * Displays buttons to modify the user profile and logout.
 * If the user clicks the "Edit Profile" button, a form to edit the profile is shown.
 * If the user clicks the "Save" button in the edit form, the profile is saved.
 * A "Logout" button is also available to log out of the application.
 * @param {Object} props
 * @param {Object} props.profile
 * @param {Function} props.onLogoutClick A callback function that will be called when the logout button is clicked.
 * @param {Function} props.onProfileUpdate A callback function that will be called when the profile has been updated.
 * @returns {JSX.Element} A set of buttons for editing the profile and logging out.
 */
function ProfileActions({ profile, onProfileUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState(null);

  /**
   *
   */
  function handleEditClick() {
    setIsEditing(true);
    setError(null);
  }

  /**
   *
   */
  function handleCancelEdit() {
    setIsEditing(false);
  }

  /**
   *
   * @param newProfileData
   */
  function handleSaveProfile(newProfileData) {
    updateProfile(profile.id, newProfileData)
      .then((updated) => {
        onProfileUpdate(updated);
        setIsEditing(false);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  /**
   *
   */
  async function handleLogout() {
    try {
      await fetch(logoutURL(), {
        method: "GET",
        credentials: "include",
      });
      window.location.href = loginURL();
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
    }
  }

  return (
    <div className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4 mt-6">
      {isEditing ? (
        <>
          {error && <p className="text-red-500">{error}</p>}
          <ProfileEdit
            initialUsername={profile.pseudo}
            initialBio={profile.description}
            onSave={handleSaveProfile}
            onCancel={handleCancelEdit}
          />
        </>
      ) : (
        <>
          <button
            onClick={handleEditClick}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full"
          >
            Modifier le profil
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full"
          >
            Se déconnecter
          </button>
        </>
      )}
    </div>
  );
}

ProfileActions.propTypes = {
  profile: PropTypes.shape({
    id: PropTypes.number.isRequired,
    pseudo: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  onProfileUpdate: PropTypes.func.isRequired,
};

export default ProfileActions;
