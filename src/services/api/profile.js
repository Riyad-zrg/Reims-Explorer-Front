import { loginURL } from "./users"; // Import loginURL from users.js
const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Fetches the logged-in user's profile information.
 * Redirects to the login page if the user is not authenticated.
 * @returns {Promise<Object>} An object containing the profile data.
 * @throws {Error} If the request fails.
 */
export function fetchProfile() {
  return fetch(`${BASE_URL}/myAccount`, {
    method: "GET",
    credentials: "include",
  }).then((response) => {
    if (response.status === 401) {
      // Not logged in => redirect to login page
      window.location.href = loginURL();
      return null; // Prevent further processing
    }
    if (!response.ok) {
      throw new Error("Error while fetching user profile");
    }
    return response.json();
  });
}

/**
 * Updates the logged-in user's profile information.
 * @param id
 * @param {Object} data The profile data to update.
 * @returns {Promise<Object>} An object containing the updated profile data.
 * @throws {Error} If the request fails.
 */
export function updateProfile(id, data) {
  return fetch(`${BASE_URL}/visiteurs/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/merge-patch+json" },
    credentials: "include",
    body: JSON.stringify(data),
  }).then((response) => {
    if (!response.ok) {
      if (response.status === 422) {
        return response.json().then((errJson) => {
          if (errJson && Array.isArray(errJson.violations)) {
            const pseudoViolation = errJson.violations.find(
              (violation) => violation.propertyPath === "pseudo",
            );
            if (pseudoViolation) {
              throw new Error("Ce pseudo est déjà pris !");
            }
          }
          throw new Error("Erreur de validation.");
        });
      }
      throw new Error("Error while updating user profile");
    }
    return response.json();
  });
}
