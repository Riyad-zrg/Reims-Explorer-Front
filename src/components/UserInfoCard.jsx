import userLogo from "../assets/img/default-user-logo.png";

/**
 *
 */
function UserInfoCard() {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="flex justify-center mb-6">
        <img
          src={userLogo}
          alt="User Profile"
          className="w-32 h-32 rounded-full border-4 border-gray-600 object-cover"
        />
      </div>
      <h2 className="text-center text-white text-2xl font-bold">
        Nom de l'utilisateur
      </h2>
      <p className="text-center text-gray-400">Description de l'utilisateur</p>
    </div>
  );
}

export default UserInfoCard;
