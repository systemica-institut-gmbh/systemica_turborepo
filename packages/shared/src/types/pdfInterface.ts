export type TemplateCache = {
    baseHtml: string;
    logoHtml: string;
    footerTemplate: string;
    compiledFooterHtml: string;
    styleCss: string;
};

type HeaderFormData = {
    shippingAddress?: {
        companyName?: string;
        name?: string;
        streetAddress?: string;
        place?: string;
        postalCode?: string;
    };
    documentType: string;
    invoiceAddress?: {
        companyName?: string;
        name?: string;
        streetAddress?: string;
        place?: string;
        postalCode?: string;
    };
    headerDetails: {
        headerVariable: string;
        headerValue: string;
    }[];
};

interface HeaderVariables {
    formData: HeaderFormData;
}

export interface FooterVariables {
    formData: {
        [key: string]: string | number;
    };
}

export interface TemplateParams {
    contentFileName: string;
    contentVariables: object;
    headerVariables?: HeaderVariables;
    footerVariables?: FooterVariables;
}

export interface CreateProcessorParams {
    pdfFormat?: "portrait" | "landscape";
    template: TemplateParams;
}

export interface RenderPdfProcessorParams {
    template: TemplateParams;
    pdfFormat: "portrait" | "landscape";
    margin?: {
        top: string;
        bottom: string;
        right?: string;
        left?: string;
    } | null;
}

export interface RenderPdfResult {
    htmlContent: string;
    footer: string;
    header: string;
}

export interface FilenameAnnotationStyle {
    /** X coordinate for filename text placement (default: 70) */
    x?: number;
    /** Y coordinate for filename text placement (default: 820) */
    y?: number;
    /** Font size for filename text (default: 10) */
    fontSize?: number;
    /** Text color in RGB format (default: rgb(1, 0, 0) - red) */
    color?: { r: number; g: number; b: number };
    /** Custom font path (optional - uses Inter Medium if available) */
    fontPath?: string;
}

export interface MergePdfProcessorParams {
    inputFilePaths: string[] | string;
    outputFilePath: string;
    outputType?: "base64" | "file" | "buffer";
    /**
     * Array of original filenames to display as annotations on each merged PDF.
     * Should match the order of inputFilePaths. If provided, filenames will be
     * added at the top of each page of the corresponding PDF.
     */
    originalFilenameAnnotations?: string[];
    /**
     * Styling options for filename annotations. Only used when originalFilenameAnnotations is provided.
     */
    annotationStyle?: FilenameAnnotationStyle;
}

export interface PDFOptions {
    displayHeaderFooter?: boolean;
    headerTemplate?: string;
    footerTemplate?: string;
    format?: "Letter" | "Legal" | "Tabloid" | "Ledger" | "A0" | "A1" | "A2" | "A3" | "A4" | "A5" | "A6";
    height?: string | number;
    width?: string | number;
    landscape?: boolean;
    margin?: {
        top?: string | number;
        right?: string | number;
        bottom?: string | number;
        left?: string | number;
    };
    outline?: boolean;
    pageRanges?: string;
    path?: string;
    preferCSSPageSize?: boolean;
    printBackground?: boolean;
    scale?: number;
    tagged?: boolean;
}
