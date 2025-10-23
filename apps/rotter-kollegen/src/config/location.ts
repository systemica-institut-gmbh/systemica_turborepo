// src/data/locations.ts
export interface LocationData {
    id: string;
    name: string;
    image: string;
    address: string[];
    navigationLink: string;
    locationLink: string;
}

// Use your existing locationsData structure
export const locationsData: LocationData[] = [
    {
        id: "ulm",
        name: "Ulm",
        image: "/locations/ulm-w960.webp",
        address: ["Rotter & Kollegen", "Münsterplatz 40", "89077 Ulm"],
        navigationLink: "https://www.google.com/maps/place/M%C3%BCnsterplatz+40%2C+89077+Ulm",
        locationLink: "/standort/ulm",
    },
    {
        id: "karlsruhe",
        name: "Karlsruhe",
        image: "/locations/karlsruhe-w960.webp",
        address: ["Rotter & Kollegen", "Ettlinger Str. 59", "76137 Karlsruhe"],
        navigationLink: "https://www.google.com/maps/place/Ettlinger+Str.+59%2C+76137+Karlsruhe",
        locationLink: "/standort/karlsruhe",
    },
    {
        id: "stuttgart",
        name: "Stuttgart",
        image: "/locations/stuttgart-w960.webp",
        address: ["Rotter & Kollegen", "Martin-Luther-Straße 22", "70372 Stuttgart"],
        navigationLink: "https://www.google.com/maps/place/Martin-Luther-Stra%C3%9Fe+22%2C+70372+Stuttgart",
        locationLink: "/standort/stuttgart",
    },
];

// Convert array to object for easier lookup (maintains compatibility with your existing function)
export const locations: Record<string, LocationData> = locationsData.reduce(
    (acc, location) => {
        acc[location.id] = location;
        return acc;
    },
    {} as Record<string, LocationData>
);

/**
 * Get a team location by their ID
 * @param {string} id - The ID of the team location
 * @returns {LocationData|undefined} - The team location object or undefined if not found
 */
export function getLocationById(id: string): LocationData | undefined {
    return locationsData.find((location) => location.id === id);
}
