const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Récupère les informations du profil de l'utilisateur connecté.
 * @returns {Promise<Object>} Un objet contenant les données du profil.
 * @throws {Error} En cas d'échec de la requête.
 */
export function fetchProfile() {
  return fetch(`${BASE_URL}/myAccount`, {
    method: "GET",
    credentials: "include",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération du profil utilisateur");
    }
    return response.json();
  });
}

/**
 * Met à jour les informations du profil utilisateur.
 * @param {Object} data Les données à mettre à jour.
 * @returns {Promise<Object>} Un objet contenant les données mises à jour.
 * @throws {Error} En cas d'échec de la requête.
 */
export function updateProfile(data) {
  return fetch(`${BASE_URL}/myAccount`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/merge-patch+json",
    },
    body: JSON.stringify(data),
    credentials: "include",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors de la mise à jour du profil");
    }
    return response.json();
  });
}
