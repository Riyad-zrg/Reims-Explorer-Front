const BASE_URL = import.meta.env.VITE_API_PLATEFORM_URL;

/**
 * Function to retrieve api users with optional URL parameters
 * @param {URLSearchParams} urlParams URL parameters for the request
 * @returns {Promise<Response>} Json response
 */
export default function fetchAllUsers(urlParams) {
  return fetch(`${BASE_URL}/api/users?${urlParams.toString()}`, {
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
  return fetch(`${BASE_URL}/api/users/${id}`).then((response) => {
    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération du user ${id}`);
    }
    return response.json();
  });
}

/**
 * Get current user information if logged in
 * @returns {Promise<Response>|null} promise of user data if user is logged, else null
 */
export function getMyAccount() {
  return fetch(`${BASE_URL}/api/myAccount`, {
    credentials: "include", // Permet de transmettre les cookies de session
  }).then((response) => {
    if (response.status === 401) {
      return null;
    }
    if (!response.ok && response.status !== 401) {
      throw new Error("Erreur lors de la récupération de l'utilisateur");
    }
    return response.json();
  });
}

/**
 * return the login URL of the API
 * @returns {string} the login URL
 */
export function loginURL() {
  const redirectURL = window.location.href;
  return `${BASE_URL}/login?redirect=${encodeURIComponent(redirectURL)}`;
}

/**
 * return the logout URL of the API
 * @returns {string} the logout URL
 */
export function logoutURL() {
  return `${BASE_URL}/logout`;
}
