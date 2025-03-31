import SwipeCard from "../components/Swipe/SwipeCard.jsx";
import SwipeCardSkeleton from "../components/Swipe/SwipeCardSkeleton.jsx";

/**
 * View for component preview
 * @returns {JSX.Element} ComponentPreview
 */
function ComponentPreview() {
  const lieu = {
    "@context": "/api/contexts/Lieu",
    "@id": "/api/lieus/1",
    "@type": "Lieu",
    nom: "La Fontaine Subé",
    accesPMR: true,
    interditMineur: true,
    adresse: "57304 Fae Knoll Suite 466\nKylaberg, WY 66397-3885",
    quartier: "mouth",
    note: 3.23,
    description:
      "La fontaine Subé est une fontaine se situant sur la place Drouet-d'Erlon dans le centre de Reims, elle y remplaça la statue de Drouet d'Erlon",
    dateCreation: "1975-08-21T00:00:00+01:00",
    tarifAdulte: 1.5,
    tarifEnfant: 16.62,
    tarifSenior: 7.8,
    nbPersMax: 11,
    enseigne: [
      "/api/enseignes/22",
      "/api/enseignes/56",
      "/api/enseignes/57",
      "/api/enseignes/59",
      "/api/enseignes/68",
      "/api/enseignes/70",
      "/api/enseignes/76",
      "/api/enseignes/89",
      "/api/enseignes/105",
      "/api/enseignes/136",
      "/api/enseignes/155",
      "/api/enseignes/178",
      "/api/enseignes/185",
      "/api/enseignes/191",
      "/api/enseignes/234",
      "/api/enseignes/245",
      "/api/enseignes/255",
      "/api/enseignes/277",
      "/api/enseignes/282",
      "/api/enseignes/298",
      "/api/enseignes/315",
      "/api/enseignes/331",
    ],
    lieuCategorie: ["/api/lieu_categories/2"],
    latitude: 49.296423,
    longitude: 3.947143,
  };

  return (
    <div className="flex justify-center items-center min-h-screen gap-7">
      <SwipeCard lieu={lieu} onClick={(id, value) => console.log(id, value)} />
      <SwipeCardSkeleton />
    </div>
  );
}

export default ComponentPreview;
