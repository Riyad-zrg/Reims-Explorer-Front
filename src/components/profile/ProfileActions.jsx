import React, { useState } from "react";
import ProfileEdit from "./ProfileEdit.jsx";

/**
 *
 * @param root0
 * @param root0.onLogoutClick
 */
function ProfileActions({ onLogoutClick }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveProfile = (newProfileData) => {
    console.log("Profile saved:", newProfileData);
    setIsEditing(false);
  };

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
            Déconnexion
          </button>
        </>
      )}
    </div>
  );
}

export default ProfileActions;
