export interface ImageConfig {
    alt: string;
    dimensions: {
        height: string;
        width: string;
    };
    positioning: string;
}
const height = "h-[1800px]";
const width = "w-[900px]";
const positioning = "lg:-ml-72 -mr-12";

export const imageConfig: Record<string, ImageConfig> = {
    "beratung-stuttgart": {
        alt: "Psychologische Beratung in Stuttgart",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "beratung-ulm": {
        alt: "Psychologische Beratung in Ulm",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "coach-stuttgart": {
        alt: "Coaching-Angebote in Stuttgart",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "haufige-fragen": {
        alt: "Häufige Fragen - Blumen Dekoration",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "kosten-page": {
        alt: "Kosten für psychotherapeutische Behandlungen",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "private-psychotherapie": {
        alt: "Private Psychotherapie - Behandlungsraum",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "psychologe-karlsruhe": {
        alt: "Psychologe in Karlsruhe",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "psychologe-stuttgart": {
        alt: "Psychologe in Stuttgart",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "psychologe-ulm": {
        alt: "Psychologe in Ulm",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "psychotherapie-karlsruhe-privat": {
        alt: "Private Psychotherapie in Karlsruhe",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
    "psychotherapie-stuttgart-privat": {
        alt: "Private Psychotherapie in Stuttgart",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
} as const;

// Patrick you can edit the alt text here

export type ImageName = keyof typeof imageConfig;
