import { JSDOM } from "jsdom";
import { GraphDataItem } from "../types/steps";

export function processRing(
    ringData: GraphDataItem[],
    ringHTMLTemplate: string,
    ringPlaceholder: string,
    html: string
): string {
    const ringHTML = new JSDOM(
        `<!DOCTYPE html><body>${ringHTMLTemplate} </body>`
    );
    const tempDiv = ringHTML.window.document.body;

    const modifiedElements: Element[] = [];
    const addGeneratedNumbers: string[] = [];

    // Assuming ringData is an array of objects with a "Name" property
    ringData?.forEach((item: GraphDataItem) => {
        const number = getRandomUniqueNumber(1, 12, addGeneratedNumbers);
        const elementsToReplace = tempDiv.querySelector(
            `div.clock-number:nth-child(${number})`
        );

        if (elementsToReplace) {
            elementsToReplace.innerHTML = getInitials(item.name || ''); // Replace innerHTML with Name property
            elementsToReplace.classList.add(
                item.positive ? "clock-number-bg-green" : "clock-number-bg-red"
            );
            modifiedElements.push(elementsToReplace);
        }
    });

    // Serialize the modified elements to get the HTML
    const modifiedHTML = modifiedElements
        .map((element: Element) => element.outerHTML)
        .join("");
    return html.replace(ringPlaceholder, modifiedHTML);
}

export function getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomUniqueNumber(min: number, max: number, existingNumbers: string[]): string {
    let number: string;

    do {
        number = String(getRandomNumber(min, max));
    } while (existingNumbers.includes(number));

    existingNumbers.push(number);

    return number;
}

export function getInitials(name: string): string {
    if (!name) return '';
    const words = name.split(' ');
    const initials = words.map((word: string) => word[0]?.toUpperCase() || '').join('');
    return initials;
}