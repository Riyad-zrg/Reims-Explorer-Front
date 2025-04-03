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
  const url = `${BASE_URL}/lieux/${id}`;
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

/**
 * Met à jour une exploration existante
 * @param {string} explorationId L'ID de l'exploration à mettre à jour
 * @param {Object} data Les données à mettre à jour
 * @returns {Promise<Object>} - La réponse JSON
 */
export function patchExploration(explorationId, data) {
  const apiUrl = explorationId.startsWith("/api/")
    ? `${BASE_URL}${explorationId.replace("/api/", "/")}`
    : `${BASE_URL}/api/explorations/${explorationId}`;

  console.log("URL finale utilisée :", apiUrl);

  return fetch(apiUrl, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/merge-patch+json",
    },
    body: JSON.stringify(data),
    credentials: "include",
  }).then((response) => {
    if (!response.ok) {
      throw new Error(
        `Erreur lors de la mise à jour de l'exploration (Code: ${response.status})`,
      );
    }
    return response.json();
  });
}
