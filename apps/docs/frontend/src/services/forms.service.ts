import { FileProcessingResult, PdfGenerationRequest, PdfGenerationResponse } from "@app-types/forms";
import { ApiResponse } from "@app-types/forms";
import http from "../utils/axiosInstance";
import { AxiosResponse } from "axios";

/**
 * Saves PDF files to the server
 * @param formData - FormData containing the PDF files to upload
 * @returns Promise<FileProcessingResult>
 */
export const savePdfs = async (formData: FormData): Promise<FileProcessingResult> => {
    try {
        const response = await http.post('/savePdfs', formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error saving PDFs:', error);
        throw error;
    }
};

/**
 * Saves travel expense PDF files to the server and merges them
 * @param formData - FormData containing the travel expense files
 * @returns Promise<FileProcessingResult>
 */
export const saveTravelExpensesPdfs = async (formData: FormData): Promise<FileProcessingResult> => {
    try {
        const response = await http.post('/saveTravelExpensesPdfs', formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error saving travel expense PDFs:', error);
        throw error;
    }
};

/**
 * Generates a PDF document from the provided data
 * @param data - The data to generate PDF from
 * @returns Promise<PdfGenerationResponse>
 */
export const generatePdf = async (data: PdfGenerationRequest): Promise<PdfGenerationResponse> => {
    try {
        const response = await http.post('/generatePdf', data);
        return response;
    } catch (error) {
        console.error('Error generating PDF:', error);
        throw error;
    }
};

/**
 * Utility function to get file extension from filename
 * @param filename - The filename to extract extension from
 * @returns string - The file extension including the dot
 */
export const getFileExtension = (filename: string): string => {
    return filename.substring(filename.lastIndexOf('.'));
};

/**
 * Saves images to the server
 * @param formData - FormData containing the images to upload
 * @returns Promise<FileProcessingResult>
 */
export const saveImages = async (formData: FormData): Promise<FileProcessingResult> => {
    try {
        const response = await http.post('/saveImages', formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error saving images:', error);
        throw error;
    }
};

/**
 * Approves a submission
 * @param id - The ID of the submission to approve
 * @returns Promise<AxiosResponse<ApiResponse>>
 */
export const approve = async (id: string): Promise<AxiosResponse<ApiResponse>> => {
    try {
        const response = await http.get(`/approve/${id}`);
        return response;
    } catch (error) {
        console.error('Error approving submission:', error);
        throw error;
    }
};

/**
 * Rejects a submission
 * @param id - The ID of the submission to reject
 * @returns Promise<AxiosResponse<ApiResponse>>
 */
export const reject = async (id: string): Promise<AxiosResponse<ApiResponse>> => {
    try {
        const response = await http.get(`/reject/${id}`);
        return response;
    } catch (error) {
        console.error('Error rejecting submission:', error);
        throw error;
    }
};

/**
 * Submits a rejection justification
 * @param data - The rejection justification data
 * @returns Promise<AxiosResponse<ApiResponse>>
 */
export const rejectJustification = async (data: ApiResponse): Promise<AxiosResponse<ApiResponse>> => {
    try {
        const response = await http.post('/reject-justification/', data);
        return response;
    } catch (error) {
        console.error('Error submitting rejection justification:', error);
        throw error;
    }
}; 