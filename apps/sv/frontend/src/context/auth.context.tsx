'use client';

import React, { createContext, useReducer, useEffect, ReactNode } from "react";

// Type definitions
interface UserData {
    token?: string;
    isAdmin?: number;
    isFirst?: number;
    status?: number;
    [key: string]: any; // Allow for additional properties
}

interface AuthState {
    isLoggedin: boolean;
    userData: UserData;
    isRegisterClicked: boolean;
    isForgotClicked: boolean;
}

type AuthAction =
    | {
        type: "LOGIN";
        payload: {
            isLoggedin: boolean;
            userData: UserData;
        };
    }
    | {
        type: "UPDATE";
        payload: {
            userData: UserData;
        };
    }
    | {
        type: "UPDATE_CLICK";
        payload: {
            isRegisterClicked?: boolean;
            isForgotClicked?: boolean;
        };
    }
    | {
        type: "INITIAL_STATE";
    };

interface AuthContextType {
    state: AuthState;
    dispatch: React.Dispatch<AuthAction>;
}

interface AuthProviderProps {
    children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const { Provider } = AuthContext;

const initialState: AuthState = {
    isLoggedin: false,
    userData: {},
    isRegisterClicked: false,
    isForgotClicked: false,
};

const authReducer = (state: AuthState = initialState, action: AuthAction): AuthState => {
    switch (action?.type) {
        case "LOGIN":
            return {
                ...state,
                isLoggedin: action?.payload?.isLoggedin,
                userData: action?.payload?.userData,
            };
        case "UPDATE":
            return {
                ...state,
                userData: action?.payload?.userData,
            };
        case "UPDATE_CLICK":
            return {
                ...state,
                isRegisterClicked: action?.payload?.isRegisterClicked ?? state.isRegisterClicked,
                isForgotClicked: action?.payload?.isForgotClicked ?? state.isForgotClicked,
            };
        case "INITIAL_STATE":
            return { ...initialState };
        default:
            return state;
    }
};

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    useEffect(() => {
        const isLoggedin = localStorage.getItem("sv-loggedin");
        if (isLoggedin === "true") {
            const userDataString = localStorage.getItem("sv-user-data");
            if (userDataString) {
                try {
                    const userData: UserData = JSON.parse(userDataString);
                    dispatch({
                        type: "LOGIN",
                        payload: { isLoggedin: true, userData: userData },
                    });
                } catch (error) {
                    console.error("Failed to parse user data from localStorage:", error);
                }
            }
        }
    }, []);

    return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

// Custom hook for using the auth context
export const useAuth = (): AuthContextType => {
    const context = React.useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export { AuthProvider, AuthContext };
export type { AuthState, AuthAction, UserData, AuthContextType }; 