const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Function to retrieve api explorations with optional URL parameters
 * @param {URLSearchParams} [urlParams] URL parameters for the request
 * @returns {Promise<Response>} Json response
 */
export default function fetchAllExplorations(urlParams) {
  return fetch(
    urlParams
      ? `${BASE_URL}/explorations?${urlParams.toString()}`
      : `${BASE_URL}/explorations`,
    {
      method: "GET",
      credentials: "include",
    },
  ).then((response) => {
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des explorations");
    }
    return response.json();
  });
}

/**
 * Function to retrieve expedition details
 * @param {number} id exploration id
 * @returns {Promise<Response>} Json response
 */
export function getExplorationDetails(id) {
  return fetch(`${BASE_URL}/explorations/${id}`, {
    method: "GET",
    credentials: "include",
  }).then((response) => {
    if (!response.ok) {
      return response.text().then((text) => {
        throw new Error(
          `Erreur lors de la récupération de l'exploration ${id}: ${text}`,
        );
      });
    }
    return response.json();
  });
}

/**
 * Extracts the ID from a selection
 * @param {string} selection The selection
 * @returns {number} - The extracted ID
 */
export function getId(selection) {
  const parts = selection.split("/");
  return parseInt(parts.at(-1), 10);
}

/**
 * Fetches details of a specific enseigne by its ID.
 * @param {string} id The ID of the enseigne to retrieve.
 * @returns {Promise<Object>} A promise resolving to the enseigne details.
 * @throws {Error} If the request fails.
 */
export function getEnseigneDetails(id) {
  const url = `${BASE_URL}/enseignes/${id}`;
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération de l'enseigne: ${id}`);
    }
    return response.json();
  });
}

/**
 * Fetches details of a specific lieu by its ID.
 * @param {string} id The ID of the lieu to retrieve.
 * @returns {Promise<Object>} A promise resolving to the lieu details.
 * @throws {Error} If the request fails.
 */
export function getLieuDetails(id) {
  const url = `${BASE_URL}/lieus/${id}`;
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération du lieu: ${id}`);
    }
    return response.json();
  });
}

/**
 * Function to create a new exploration
 * @param {Object} data The data of the exploration to create
 * @returns {Promise<Response>} Json response
 */
export function postExploration(data) {
  return fetch(`${BASE_URL}/explorations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/ld+json",
    },
    body: JSON.stringify(data),
    credentials: "include",
  }).then((response) => {
    if (response.status !== 201) {
      throw new Error(
        `Erreur lors de la création de l'exploration ${response.status}`,
      );
    }
    return response.json();
  });
}
