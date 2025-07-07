export interface ApiResponse {
    status: number;
    data: any;
    message?: string;
}

export interface UserData {
    id?: string;
    email?: string;
    name?: string;
    role?: string;
    [key: string]: any;
} 