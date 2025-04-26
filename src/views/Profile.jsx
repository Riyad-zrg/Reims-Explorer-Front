import { useEffect, useState } from "react";
import { fetchProfile } from "../services/api/profile";
import { logoutURL } from "../services/api/users";
import Navbar from "../components/Navbar";
import UserInfoCard from "../components/profile/UserInfoCard.jsx";
import Map from "../components/Map";
import AnimatedNumberCard from "../components/AnimatedNumberCard.jsx";
import Loading from "../components/Loading.jsx";

/**
 * Composant principal pour afficher les informations du profil de l'utilisateur.
 * Récupère les données du profil depuis l'API et les affiche.
 * @returns {JSX.Element} Le composant Profil.
 */
function Profile() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Récupère les informations du profil de l'utilisateur connecté.
   * Utilise le hook useEffect pour charger les données à l'initialisation du composant.
   */
  useEffect(() => {
    fetchProfile()
      .then((data) => {
        setProfileData({
          ...data,
          expeditionsCount: data.expeditionsCount ?? 0,
          kmTraveled: data.kmTraveled ?? 0,
          placesVisited: data.placesVisitedData
            ? data.placesVisitedData.length
            : 0,
        });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  /**
   *
   * @param updatedProfile
   */
  function handleProfileUpdate(updatedProfile) {
    setProfileData({
      ...updatedProfile,
      expeditionsCount: updatedProfile.expeditionsCount ?? 0,
      kmTraveled: updatedProfile.kmTraveled ?? 0,
      placesVisited: updatedProfile.placesVisitedData
        ? updatedProfile.placesVisitedData.length
        : 0,
    });
  }

  /**
   *
   */
  function handleLogout() {
    window.location.href = logoutURL();
  }

  let content;

  if (loading) {
    content = (
      <div className="flex items-center justify-center min-h-screen">
        <Loading />
      </div>
    );
  } else if (error) {
    content = <p>Erreur lors du chargement des données : {error}</p>;
  } else if (!profileData) {
    content = <p>Aucune donnée de profil disponible</p>;
  } else {
    content = (
      <>
        <UserInfoCard
          profile={profileData}
          onLogoutClick={handleLogout}
          onProfileUpdate={handleProfileUpdate}
        />
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-6">
          <AnimatedNumberCard
            number={profileData.expeditionsCount}
            text="Nb Expéditions"
            color="purple"
          />
          <AnimatedNumberCard
            number={profileData.kmTraveled}
            text="Nb Km Parcourus"
            color="green"
          />
          <AnimatedNumberCard
            number={profileData.placesVisited}
            text="Nb Lieux visités"
            color="blue"
          />
        </div>
        <div className="flex justify-center mt-12 px-4 w-full">
          <Map
            lieux={profileData.placesVisitedData || []}
            height={500}
            className="w-full rounded-lg shadow-lg dark:bg-gray-800"
          />
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden caret-transparent dark:bg-gray-900 bg-white">
      <div className="h-20 mb-10">
        <Navbar />
      </div>
      <div className="flex flex-col justify-center items-center px-4 sm:px-8 lg:px-16">
        <div className="w-full max-w-4xl p-6 bg-white rounded-lg shadow-lg dark:bg-gray-800">
          {content}
        </div>
      </div>
    </div>
  );
}

export default Profile;
