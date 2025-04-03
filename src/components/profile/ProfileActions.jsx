import React from "react";

/**
 *
 */
function ProfileActions() {
  return (
    <div className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4 mt-6">
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full">
        Modifier le profil
      </button>
      <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full">
        Déconnexion
      </button>
    </div>
  );
}

export default ProfileActions;
