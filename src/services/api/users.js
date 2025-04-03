const BASE_URL = import.meta.env.VITE_API_URL;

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

/**
 * Get current user information if logged in
 * @returns {Promise<Response>|null} promise of user data if user is logged, else null
 */
export function getMyAccount() {
  return fetch(`${BASE_URL}/myAccount`, {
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

/**
 * Creates a Visiteur account
 * @param {JSON} data the data of the user
 * @returns {Promise<Response>|null} promise of the created user's account
 */
export function postVisiteur(data) {
  return fetch(`${BASE_URL}/register`, {
    method: "POST",
    credentials: "include",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/ld+json",
    },
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Création impossible, erreur ${response.status}`);
    }
    return response.json();
  });
}

/**
 * Updates a Visiteur account
 * @param {number} id User ID
 * @param {Object} data updated user data
 * @returns {JSX.Promise} promise of the updated user
 */
export function updateSelf(id, data) {
  return fetch(`${BASE_URL}/visiteurs/${id}`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/merge-patch+json",
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Mise à jour impossible, erreur ${response.status}`);
    }
    return response.json();
  });
}
