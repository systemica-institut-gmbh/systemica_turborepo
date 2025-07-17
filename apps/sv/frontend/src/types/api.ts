export interface BaseApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export interface ErrorResponse {
    message: string;
    code?: string;
    response?: {
        status: number;
        data?: {
            message: string;
        };
    };
}

// Specific API Response Types
export interface RegisterApiResponse {
    message: string;
}

export interface ForgotPasswordApiResponse {
    message: string;
} 