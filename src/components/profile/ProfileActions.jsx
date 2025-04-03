import React, { useState } from "react";
import ProfileEdit from "./ProfileEdit.jsx";
import PropTypes from "prop-types";

/**
 * ProfileActions Component
 *
 * Displays buttons to modify the user profile and logout.
 * If the user clicks the "Edit Profile" button, a form to edit the profile is shown.
 * If the user clicks the "Save" button in the edit form, the profile is saved.
 * A "Logout" button is also available to log out of the application.
 * @param {Object} props
 * @param {Function} props.onLogoutClick A callback function that will be called when the logout button is clicked.
 * @returns {JSX.Element} A set of buttons for editing the profile and logging out.
 */
function ProfileActions({ onLogoutClick }) {
  const [isEditing, setIsEditing] = useState(false);

  /**
   *
   */
  function handleEditClick() {
    setIsEditing(true);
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
    console.log("Profile saved:", newProfileData);
    setIsEditing(false);
  }

  return (
    <div className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4 mt-6">
      {isEditing ? (
        <ProfileEdit onSave={handleSaveProfile} onCancel={handleCancelEdit} />
      ) : (
        <>
          <button
            onClick={handleEditClick}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full"
          >
            Modifier le profil
          </button>
          <button
            onClick={onLogoutClick}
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
  onLogoutClick: PropTypes.func.isRequired,
};

export default ProfileActions;
