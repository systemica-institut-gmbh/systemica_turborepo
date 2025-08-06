export const locationsData = [
    {
        id: "ulm",
        name: "Ulm",
        image: "/photos/ulm.jpg",
        address: ["Rotter & Kollegen", "Münsterplatz 40", "89077 Ulm"],
        navigationLink: "https://www.google.com/maps/place/M%C3%BCnsterplatz+40%2C+89077+Ulm",
        locationLink: "/standort/ulm",
    },
    {
        id: "karlsruhe",
        name: "Karlsruhe",
        image: "/photos/karlsruhe.jpg",
        address: ["Rotter & Kollegen", "Ettlinger Str. 59", "76137 Karlsruhe"],
        navigationLink: "https://www.google.com/maps/place/Ettlinger+Str.+59%2C+76137+Karlsruhe",
        locationLink: "/standort/karlsruhe",
    },
    {
        id: "stuttgart",
        name: "Stuttgart",
        image: "/photos/stuttgart.jpg",
        address: ["Rotter & Kollegen", "Martin-Luther-Straße 22", "70372 Stuttgart"],
        navigationLink: "https://www.google.com/maps/place/Martin-Luther-Stra%C3%9Fe+22%2C+70372+Stuttgart",
        locationLink: "/standort/stuttgart",
    },
];

/**
 * Get a team location by their ID
 * @param {string} id - The ID of the team location
 * @returns {object|null} - The team location object or null if not found
 */
export function getLocationById(id) {
    return locationsData.find((location) => location.id == id);
}
