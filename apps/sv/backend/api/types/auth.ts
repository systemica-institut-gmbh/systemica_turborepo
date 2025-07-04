export interface AuthCredentials {
    email: string;
    password: string;
}

export interface ApiResponse {
    status_code: number;
    message: string;
    data?: any;
}

export interface ForgotPasswordData {
    email: string;
}

export interface ChangePasswordData {
    token: string;
    password: string;
}

export interface ChangeStatusData {
    status: number;
} 