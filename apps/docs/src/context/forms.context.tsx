'use client';

import React, { createContext, useReducer, ReactNode } from 'react';
import { FormAction, FormContextType, FormState } from "@types-mui/forms";

// Initial state
const initialState: FormState = {
    step1: undefined,
    controlledValues: undefined,
    uploadedAttachments: [],
    individualParticipation: [],
};

// Reducer function
const formReducer = (state: FormState, action: FormAction): FormState => {
    switch (action.type) {
        case 'STEP1':
            return {
                ...state,
                step1: action.payload.step1,
            };
        case 'CONTROLLED_VALUES':
            return {
                ...state,
                controlledValues: action.payload.controlledValues,
            };
        case 'UPLOADED_ATTACHMENTS':
            return {
                ...state,
                uploadedAttachments: action.payload.uploadedAttachments || [],
            };
        case 'INDIVIDUAL_PARTICIPATION':
            return {
                ...state,
                individualParticipation: action.payload.individualParticipation || [],
            };
        default:
            return state;
    }
};

// Create context
export const FormContext = createContext<FormContextType>({
    state: initialState,
    dispatch: () => { },
});

// Context provider props
interface FormProviderProps {
    children: ReactNode;
}

// Context provider component
export const FormProvider: React.FC<FormProviderProps> = ({ children }) => {
    const [state, dispatch] = useReducer(formReducer, initialState);

    const value: FormContextType = {
        state,
        dispatch,
    };

    return (
        <FormContext.Provider value={value}>
            {children}
        </FormContext.Provider>
    );
}; 