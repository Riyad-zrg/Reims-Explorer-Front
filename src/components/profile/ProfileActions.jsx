import React from "react";

/**
 * ProfileActions Component
 *
 * Displays buttons for editing the profile and logging out.
 * When the "Edit Profile" button is clicked, it triggers the profile edit mode.
 * @param root0
 * @param root0.onEditClick
 * @param root0.onLogoutClick
 */
function ProfileActions({ onEditClick, onLogoutClick }) {
  return (
    <div className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4 mt-6">
      <button
        onClick={onEditClick}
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
    </div>
  );
}

export default ProfileActions;
