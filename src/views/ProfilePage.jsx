import React from "react";
import Navbar from "../components/Navbar";
import UserInfoCard from "../components/UserInfoCard";
import UserStatsCard from "../components/UserStatsCard";

/**
 *
 */
function ProfilePage() {
  return (
    <div className="bg-gray-900 min-h-screen pt-24">
      <Navbar />
      <div className="flex justify-center items-center py-20">
        <div className="w-full max-w-4xl p-4 bg-gray-800 rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <img
              src="../assets/img/default-user-logo.png"
              alt="User Profile"
              className="w-32 h-32 rounded-full mx-auto mb-4"
            />
            <h2 className="text-3xl font-bold text-white">
              Nom de l'utilisateur
            </h2>
          </div>
          <UserInfoCard />
          <div className="mt-8 flex justify-around gap-6">
            <UserStatsCard number={120} text="Nb Expéditions" color="purple" />
            <UserStatsCard number={85} text="Nb Km Parcourus" color="green" />
            <UserStatsCard number={200} text="Nb Lieux visités" color="blue" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
