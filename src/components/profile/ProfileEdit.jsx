import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

/**
 *
 * @param root0
 * @param root0.initialUsername
 * @param root0.initialBio
 * @param root0.onSave
 * @param root0.onCancel
 */
function ProfileEdit({ initialUsername, initialBio, onSave, onCancel }) {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    setUsername(initialUsername || "");
    setBio(initialBio || "");
  }, [initialUsername, initialBio]);

  /**
   *
   * @param e
   */
  function handleSubmit(e) {
    e.preventDefault();
    onSave({ pseudo: username, description: bio });
  }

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
            className="w-full p-3 border border-gray-600 rounded-md text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 caret-black dark:caret-white"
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
            className="w-full p-3 border border-gray-600 rounded-md text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 caret-black dark:caret-white"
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
            onClick={onCancel}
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
  initialUsername: PropTypes.string,
  initialBio: PropTypes.string,
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ProfileEdit;
