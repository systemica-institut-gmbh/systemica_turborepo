import { StaticImageData } from "next/image";
import { ReactElement } from "react";

export type ButtonType = {
    text: string;
    href: string;
    color: string;
    bgColor: string;
};

export type HomeSectionType = {
    title: string | ReactElement;
    text: string | ReactElement;
    textTag?: string;
    textIsBold?: boolean;
    primaryButtonText?: string;
    buttonHref?: string;
    links: {
        text: string;
        href: string;
    }[];
    image?: StaticImageData;
    bgColor: string;
};

export type GridSectionsDataType = (
    | SectionParagraphType
    | LeftBorderedSectionType
    | SectionCardType
    | SectionInfoType
)[];

export type SectionParagraphType = {
    type: "paragraph";
    title: string;
    titleIsLink?: boolean;
    titleHref?: string;
    paragraphs: ReactElement[];
    size?: string;
};

export type SectionCardType = {
    type: "card";
    title?: string;
    personName?: string;
    text: string;
    links: {
        icon: any;
        text: string;
        href: string;
        altText: string;
    }[];
    image?: StaticImageData;
    imgAltText?: string;
    imgClasses?: string;
    dynamicContent?: boolean;
    footerTitle?: string;
    footerText?: string;
    footerButtons?: ButtonType[];
    unResponsive?: boolean;
};

export type SectionInfoType = {
    type: "info";
    icon: StaticImageData;
    iconAlt: string;
    title?: string;
    text: string;
    color: string;
    titleColor?: string;
    bg: string;
    border: string;
};

export type MainBlueSectionType = {
    title: string;
    link: {
        text: string;
        href: string;
    };
    text: string;
    buttons: ButtonType[];
    img: StaticImageData;
};

export type LeftBorderedSectionType = {
    type: "leftBorderedSection";
    title: string;
    paragraphs: ReactElement[];
};

export type TherapistType = {
    image: StaticImageData;
    name: string;
    title: string;
    location: string;
};

export type FormInputType = {
    type: string;
    name: string;
    placeholder: string;
    value: string;
    classNames: string;
    required?: boolean;
};

export type FormInputGroupType = {
    title: string;
    badge?: string;
    classNames: string;
    fields: FormInputType[];
};

export type QuestionnaireQuestionType = {
    text: string;
    responseVal: number | null;
    reponseText: string | null;
};

export type RatingScaleType = {
    value: number;
    text: string;
};

export type UserFormAnswers = {
    questionGroups: {
        title: string;
        responses: {
            title: string;
            response: string;
        }[];
    }[];
    questionnaire: {
        title: string;
        responses:
            | {
                  question: string;
                  reponseVal: number | null;
                  reponseText: string | null;
              }[]
            | undefined;
    };
    subject: string;
};
