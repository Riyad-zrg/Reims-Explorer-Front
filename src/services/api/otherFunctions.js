/**
 * Extracts the ID from a selection
 * @param {string} selection The selection
 * @returns {number} - The extracted ID
 */
export function getId(selection) {
  const parts = selection.split("/");
  return parseInt(parts.at(-1), 10);
}
