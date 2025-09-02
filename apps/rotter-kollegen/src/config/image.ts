export interface ImageConfig {
    alt: string;
    dimensions: {
        height: string;
        width: string;
    };
    positioning: string;
}

// Updated dimensions for bigger image with better aspect ratio - inspired by FooterBanner approach
const height = "h-[28rem] md:h-[32rem] lg:h-[36rem] xl:h-[40rem]";
const width = "w-auto"; // Let width scale with aspect ratio like FooterBanner
const positioning = "lg:-ml-96 -mr-16"; // Removed padding, extended further left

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
    "coach-ulm": {
        alt: "Coaching-Angebote in Ulm",
        dimensions: {
            height: height,
            width: width,
        },
        positioning: positioning,
    },
} as const;

// Patrick you can edit the alt text here

export type ImageName = keyof typeof imageConfig;
