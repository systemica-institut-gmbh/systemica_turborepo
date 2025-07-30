import {Metadata} from "next";

const API_BASE_URL: string = process.env.NODE_ENV === 'production' ?
    'https://api.systemica-institut.de' : 'https://stagingapi.systemica-institut.de';

export const getCurriculum = async (curriculumId: string) => {
    const response = await fetch(`${API_BASE_URL}/PublicCurricula/${curriculumId}`);

    if (response.status !== 200) {
        throw new Error()
    } else {
        return await response.json();
    }
}

export const getWorkshop = async (eventId: string) => {
    const response = await fetch(`${API_BASE_URL}/PublicEvents/${eventId}`);

    if (response.status !== 200) {
        throw new Error()
    } else {
        return await response.json();
    }
}

const getDocumentText = (document?: Record<string, any>) => {
    if (!document) {
        return '';
    } else if (document.content?.length > 0) {
        return document.content.reduce((acc: string, curr: Record<string, any>) => {
            return acc.concat(getDocumentText(curr));
        }, '')
    } else {
        return document.text;
    }
}

export const getCurriculumMetadata = (curriculum: any): Metadata => {
    return {
        title: `Systemica Institut - ${curriculum.name}`,
        description: `${getDocumentText(curriculum.subTitle)}${getDocumentText(curriculum.subText)}${getDocumentText(curriculum.text)}`,
    }
}

export const getWorkshopMetadata = (workshop: any): Metadata => {
    return {
        title: `Systemica Institut - ${workshop.name}`,
        description: `${getDocumentText(workshop.subTitle)}${getDocumentText(workshop.subText)}${getDocumentText(workshop.text)}`
    }
}