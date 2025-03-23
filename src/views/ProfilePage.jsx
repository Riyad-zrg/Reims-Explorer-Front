import React, { useState } from "react";
import Navbar from "../components/Navbar";
import UserInfoCard from "../components/UserInfoCard";
import UserStatsCard from "../components/UserStatsCard";
import ExpeditionsList from "../components/ExpeditionsList";
import { FaCog } from 'react-icons/fa';

function ProfilePage() {
    return (
        <div className="bg-gray-900 min-h-screen mt-20">
            <div className="flex flex-row h-28">
                <Navbar />
            </div>
            <div className="flex flex-col justify-center items-center">
                <div className="w-full max-w-4xl p-6 bg-gray-800 rounded-lg shadow-lg relative">
                    <button
                        className="absolute top-4 left-4 text-white">
                        <FaCog size={30} />
                    </button>
                    <div className="text-center mb-8 pt-10">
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
                    <ExpeditionsList />
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;
