import { RefObject } from 'react';
import { BaseApiResponse, ErrorResponse } from './api';
import { Supervision } from './supervision';

export interface InvoiceElement {
    _id: string;
    name: string;
    open: boolean;
    nameRef: RefObject<HTMLInputElement | null>;
    editRef: RefObject<HTMLDivElement | null>;
}

export interface InvoiceDate {
    name: string;
    open: boolean;
}

export interface ApiResponseData {
    supervision: Supervision[];
    list: Omit<InvoiceElement, 'open' | 'nameRef' | 'editRef'>[];
}

export interface DownloadResponse {
    base64Pdf: string;
    fileName: string;
}

export type ApiResponse = BaseApiResponse<ApiResponseData | DownloadResponse>;

export type { ErrorResponse };

export type ClickOption = 1 | 2 | null; 