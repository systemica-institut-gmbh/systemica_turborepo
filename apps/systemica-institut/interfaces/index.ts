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
    primaryButtonText?: string;
    buttonHref?: string;
    links?: {
        text: string;
        href: string;
        target?: string;
    }[];
    image?: StaticImageData;
    imageClasses?: string;
    bgColor: string;
};

export type GridSectionsDataType = (
    | SectionParagraphType
    | LeftBorderedSectionType
    | SectionCardType
    | SectionInfoType
    | TimeLocationSectionType
    | SimpleCardType
    | PDFDownloadButtonType
    | AccordionType
    | ShadedParagraphType
    | DownloadsType
    | InfoEventsType
)[];

export type SectionParagraphType = {
    type: "paragraph";
    title: string;
    titleTag?: string;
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
    absoluteImg?: boolean;
    dynamicContent?: boolean;
    mediaQueryCard?: SectionCardType;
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

export type TimeLocationSectionType = {
    type: "timeLocationSection";
    title: string;
    cards: {
        date: string;
        time: string;
        location: string;
    }[];
};

export type SimpleCardType = {
    type: "simpleCard";
    heading?: string;
    title: string;
    boldTitle?: boolean;
    text: string;
    image: StaticImageData;
    link?: {
        text: string;
        href: string;
    };
};

export type PDFDownloadButtonType = {
    type: "pdfDownloadButton";
    icon?: StaticImageData;
    pdfLocation: string;
    text: string;
};

export type InfoEventsType = {
    type: "infoEvents";
    title?: string;
    categories?: string[];
};

export type AccordionType = {
    type: "accordion";
    isMobileMenu?: boolean;
    title?: string;
    accordionData: AccordionDataType[];
};

export type ShadedParagraphType = {
    type: "shadedParagraph";
    title: string;
    content: ReactElement;
};

export type DownloadsType = {
    type: "downloads";
    files: {
        title: string;
        link: string;
    }[];
    btn: {
        text: string;
        href: string;
    };
};

export type MainBlueSectionType = {
    logo?: StaticImageData;
    title: string;
    link?: {
        text: string;
        href: string;
    };
    text: string;
    buttons: ButtonType[];
    img: StaticImageData;
};

export type BlueBackgroundSectionCardType = {
    type: "tab";
    title: string;
    text: string;
    image: StaticImageData;
    gridClasses: string;
};

export type LeftBorderedSectionType = {
    type: "leftBorderedSection";
    title: string;
    paragraphs: ReactElement[];
};

export type TeamMemberType = {
    department: string;
    name: string;
    title: string;
    avatar?: StaticImageData;
};

export type FormInputType = {
    type: string;
    multipleSelect?: boolean;
    name: string;
    placeholder: string;
    value: string | string[];
    classNames: string;
    required?: boolean;
    options?: string[];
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
};

export type CarouselDateCardType = {
    type: "date";
    title: string;
    description: string;
    date: Date;
    link: string;
};

export type CarouselImageCardType = {
    type: "image";
    image: StaticImageData;
    text: string;
    href: string;
};

export type CarouselCustomCardType = {
    type: "custom";
    title: string;
    content: ReactElement[];
    links?: {
        text: string;
        href: string;
    }[];
    image?: StaticImageData;
};

export type AccordionItemType = {
    title: string;
    titleLink?: string;
    links: Array<{
        text: string;
        href: string;
        isExternal?: boolean;
    }>;
};

export type AccordionDataType = {
    title: string | ReactElement;
    content: string | ReactElement;
};

export type VideoCardType = {
    type: "video";
    title: string;
    speaker: string;
    duration: string;
    targetGrp: string;
    description: string;
};

export type FacilityType = {
    name: string;
    leader: string;
    website: string;
};

export type OpenPositionType = {
    type: "career";
    id: string;
    title: string;
    location: string;
    date: string;
    positionType: string;
    description: string;
};

export type SiteLinkGroup = {
    title: string;
    titleUrl: string;
    links: {
        text: string;
        url: string;
        target?: string;
    }[];
};

export type TherapyTypesType = {
    type: "therapy";
    image: StaticImageData;
    title: string;
    subTitle: string;
    btnText?: string;
    btnHref?: string;
    cards: {
        icon: StaticImageData;
        text: ReactElement;
    }[];
};

export type BlogType = {
    coverImage: StaticImageData;
    likes: number;
    date: Date;
    title: string;
    subTitle: string;
    previewText: string;
    socialLinks: {
        text: string;
        icon: StaticImageData;
        url: string;
    }[];
    mainImageCaption?: string;
    mainSection: HomeSectionType;
    mainBlueSection: MainBlueSectionType;
    paragraphs: {
        type: string;
        title: string;
        text: ReactElement | string;
    }[];
    sectionCard: SectionCardType;
};

export type EmailAttachment = {
    filename: any;
    content: any;
    contentType: any;
};
