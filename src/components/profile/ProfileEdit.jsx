import React, { useState } from "react";
import PropTypes from "prop-types";

/**
 * ProfileEdit Component
 *
 * A form to edit the user's profile information.
 * @param {Object} props
 * @param {Function} props.onSave A callback function that will be called when the profile is saved.
 * @param {Function} props.onCancel A callback function that will be called when the edit action is canceled.
 * @returns {JSX.Element} The ProfileEdit component.
 */
function ProfileEdit(props) {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSave({ username, bio });
  };

  return (
    <div className="w-full max-w-4xl bg-white p-6 rounded-lg shadow-lg mt-8 mx-auto dark:bg-gray-800">
      <h2 className="text-black dark:text-gray-200 text-2xl font-semibold mb-6">
        Modifier le profil
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="username"
            className="block text-black dark:text-gray-200 font-medium mb-2"
          >
            Nom d'utilisateur
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded-md text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Entrez votre nom d'utilisateur"
            required
          />
        </div>

        <div>
          <label
            htmlFor="bio"
            className="block text-black dark:text-gray-200 font-medium mb-2"
          >
            Bio
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded-md text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Entrez votre bio"
            rows="4"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full"
          >
            Sauvegarder
          </button>
          <button
            type="button"
            onClick={props.onCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-full"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

ProfileEdit.propTypes = {
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ProfileEdit;
