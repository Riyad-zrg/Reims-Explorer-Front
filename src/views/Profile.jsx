import React from "react";
import Navbar from "../components/Navbar";
import UserInfoCard from "../components/profile/UserInfoCard.jsx";
import Map from "../components/Map";
import AnimatedNumberCard from "../components/AnimatedNumberCard.jsx";

/**
 *
 */
function Profile() {
  return (
    <div className="min-h-screen overflow-hidden caret-transparent dark:bg-gray-900 bg-white">
      <div className="h-20 mb-10">
        <Navbar />
      </div>

      <div className="flex flex-col justify-center items-center px-4 sm:px-8 lg:px-16">
        <div className="w-full max-w-4xl p-6 bg-white rounded-lg shadow-lg dark:bg-gray-800">
          <UserInfoCard />
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-6">
            <AnimatedNumberCard
              number={120}
              text="Nb Expéditions"
              color="purple"
            />
            <AnimatedNumberCard
              number={85}
              text="Nb Km Parcourus"
              color="green"
            />
            <AnimatedNumberCard
              number={200}
              text="Nb Lieux visités"
              color="blue"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-12 px-4 w-full">
        <div className="w-full max-w-4xl">
          <Map
            lieux={[{ latitude: 49.25343, longitude: 4.032837, nom: "Test" }]}
            height={500}
            className="w-full rounded-lg shadow-lg dark:bg-gray-800"
          />
        </div>
      </div>
    </div>
  );
}

export default Profile;
