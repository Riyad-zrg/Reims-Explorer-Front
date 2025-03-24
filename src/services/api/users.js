const BASE_URL = "localhost:8000/api";

/**
 * Function to retrieve api users with optional URL parameters
 * @param {URLSearchParams} urlParams URL parameters for the request
 * @returns {Promise<Response>} Json response
 */
export default function fetchAllUsers(urlParams) {
  return fetch(`${BASE_URL}/users?${urlParams.toString()}`, {
    method: "GET",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des bookmarks");
    }
    return response.json();
  });
}

/**
 * Function to retrieve user details
 * @param {number} id user id
 * @returns {Promise<Response>} Json response
 */
export function getUserDetails(id) {
  return fetch(`${BASE_URL}/users/${id}`).then((response) => {
    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération du user ${id}`);
    }
    return response.json();
  });
}
