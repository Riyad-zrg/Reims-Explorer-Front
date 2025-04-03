const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Fonction pour récupérer tous les restaurants avec ou sans pagination
 * @param {URLSearchParams} [urlParams=null] Paramètres d'URL pour la requête, active la pagination s'ils sont présents
 * @returns {Promise<Response>} Réponse JSON
 */
export default function fetchAllRestaurants(urlParams = null) {
  const params = urlParams
    ? new URLSearchParams(urlParams)
    : new URLSearchParams();
  if (urlParams) {
    params.set("pagination", "true");
  }

  return fetch(`${BASE_URL}/restaurants?${params.toString()}`, {
    method: "GET",
    credentials: "include",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des restaurants");
    }
    return response.json();
  });
}
