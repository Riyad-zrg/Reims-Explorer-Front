const BASE_URL = import.meta.env.API_PLATEFORM_URL;

/**
 * Function to retrieve api users with optional URL parameters
 * @param {URLSearchParams} urlParams URL parameters for the request
 * @returns {Promise<Response>} Json response
 */
export default function fetchAllExpeditions(urlParams) {
  return fetch(`${BASE_URL}/expeditions?${urlParams.toString()}`, {
    method: "GET",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des bookmarks");
    }
    return response.json();
  });
}
