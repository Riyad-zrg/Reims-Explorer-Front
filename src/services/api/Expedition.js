export const BASE_URL = "https://iut-rcc-infoapi.univ-reims.fr/bookmarks";

/**
 *
 *  @param {URLSearchParams} urlParams - Paramètres de requête pour la pagination
 */
export function fetchAllBookmarks(urlParams) {
    const url = `${BASE_URL}/bookmarks?page=${urlParams.toString()}`;
    console.log(urlParams);
    return fetch(url).then((response) => response.json());
}
