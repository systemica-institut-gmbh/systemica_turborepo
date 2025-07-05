export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    email: string;
    password: string;
    confirmPassword: string;
    code: string;
    termsPolicy: boolean;
}

export interface AuthUserData {
    token: string;
    isAdmin: number;
    isFirst: number;
    status: number;
    email?: string;
    password?: string;
}

// Component Props Types
export interface ForgotPasswordData {
    email: string;
}

export interface ForgotPasswordProps {
    onSubmit: (data: ForgotPasswordData) => void;
}

export interface LoginProps {
    onSubmit: (data: LoginFormData) => void;
    loading: boolean;
}

export interface RegisterProps {
    onSubmit: (data: RegisterFormData) => void;
    loading: boolean;
}

export interface WelcomeProps {
    onLoginClick?: () => void;
}

export interface ClickPayload {
    isRegisterClicked: boolean;
    isForgotClicked: boolean;
}

export interface ResetPasswordFormData {
    password: string;
    confirmPassword: string;
}