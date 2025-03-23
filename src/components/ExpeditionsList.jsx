import React, { useState } from "react";

const expeditionsData = [
    { id: 1, name: "Expédition 1", date: "2024-03-10", distance: 25, duration: 5 },
    { id: 2, name: "Expédition 2", date: "2024-02-20", distance: 15, duration: 3 },
    { id: 3, name: "Expédition 3", date: "2024-01-05", distance: 40, duration: 7 },
];

function ExpeditionsList() {
    const [expeditions, setExpeditions] = useState(expeditionsData);
    const [sortBy, setSortBy] = useState("date");

    const sortExpeditions = (criteria) => {
        const sorted = [...expeditions].sort((a, b) => {
            if (criteria === "date") return new Date(b.date) - new Date(a.date);
            if (criteria === "distance") return b.distance - a.distance;
            if (criteria === "duration") return b.duration - a.duration;
            return 0;
        });
        setExpeditions(sorted);
        setSortBy(criteria);
    };

    return (
        <div className="mt-12">
            <h3 className="text-xl text-white font-bold mb-4">Expéditions</h3>
            <div className="mb-4">
                <label htmlFor="sort" className="text-white mr-2">Trier par :</label>
                <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => sortExpeditions(e.target.value)}
                    className="px-4 py-2 rounded bg-gray-600 text-white"
                >
                    <option value="date">Date</option>
                    <option value="distance">Distance</option>
                    <option value="duration">Durée</option>
                </select>
            </div>
            <ul className="space-y-4">
                {expeditions.map((expedition) => (
                    <li key={expedition.id} className="bg-gray-700 p-4 rounded-lg text-white">
                        <h4 className="text-lg font-bold">{expedition.name}</h4>
                        <p className="text-sm">Date : {expedition.date}</p>
                        <p className="text-sm">Distance : {expedition.distance} km</p>
                        <p className="text-sm">Durée : {expedition.duration} h</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ExpeditionsList;
