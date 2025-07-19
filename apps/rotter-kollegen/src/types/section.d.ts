export interface ContentItem {
    type: string;
    text?: string;
    listItems?: string[];
    listType?: string;
}

export interface Section {
    title: string;
    content: ContentItem[];
}
