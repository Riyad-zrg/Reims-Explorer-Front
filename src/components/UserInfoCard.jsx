import userLogo from "../assets/img/default-user-logo.png";
import ProfileActions from "./ProfileActions.jsx";
import React from "react";

/**
 *
 */
function UserInfoCard() {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="flex items-center gap-6 ml-25">
        <img
          src={userLogo}
          alt="User Profile"
          className="w-32 h-32 rounded-full border-4 border-gray-600 object-cover ml-6"
        />
        <div>
          <h2 className="text-white text-2xl font-bold">
            Nom de l'utilisateur
          </h2>
          <p className="text-gray-400">Description de l'utilisateur</p>
        </div>
      </div>
      <ProfileActions />
    </div>
  );
}

export default UserInfoCard;
