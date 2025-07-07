"use client";

import React, { createContext, useReducer, useEffect, ReactNode, Dispatch, useContext, useState } from "react";

// Define the shape of our auth state
interface AuthState {
    isLoggedin: boolean;
    loginPage: boolean;
}

// Define all possible action types
type AuthActionType = "LOGIN" | "LOGINPAGE";

// Define the shape of our actions
interface AuthAction {
    type: AuthActionType;
    payload?: {
        isLoggedin?: boolean;
        loginPage?: boolean;
    };
}

// Define the shape of our context
interface AuthContextType {
    state: AuthState;
    dispatch: Dispatch<AuthAction>;
    user: User | null;
    setUser: (user: User | null) => void;
    isAuthenticated: boolean;
    setIsAuthenticated: (isAuthenticated: boolean) => void;
}

// Initial state
const initialState: AuthState = {
    isLoggedin: false,
    loginPage: false,
};

// Create the context with proper typing
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const { Provider } = AuthContext;

// Type-safe reducer
const authReducer = (state: AuthState = initialState, action: AuthAction): AuthState => {
    switch (action.type) {
        case "LOGIN":
            return {
                ...state,
                isLoggedin: action.payload?.isLoggedin ?? initialState.isLoggedin,
            };
        case "LOGINPAGE":
            return {
                ...state,
                loginPage: action.payload?.loginPage ?? initialState.loginPage,
            };
        default:
            return state;
    }
};

// Props type for the provider component
interface AuthProviderProps {
    children: ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Check localStorage only on the client-side
    useEffect(() => {
        const isLoggedin = localStorage.getItem("dia-loggedin");
        if (isLoggedin === "true") {
            dispatch({ type: "LOGIN", payload: { isLoggedin: true } });
        }
    }, []);

    return <Provider value={{ state, dispatch, user, setUser, isAuthenticated, setIsAuthenticated }}>{children}</Provider>;
};

// Custom hook to use the auth context
const useAuth = (): AuthContextType => {
    const context = React.useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

interface User {
    id: string;
    email: string;
    name: string;
    role: string;
}

export { AuthProvider, useAuth, type AuthContextType, type AuthState, type AuthAction };