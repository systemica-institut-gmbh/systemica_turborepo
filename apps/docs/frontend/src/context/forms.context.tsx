'use client';

import React, { createContext, useReducer, ReactNode } from 'react';
import {
    StepAllData,
    FormContextState,
    FormContextAction,
    FormContextType
} from "@app-types/forms";

// Initial state
const initialState: FormContextState = {
    step1: undefined,
    step2: undefined,
    step3: undefined,
    step4: undefined,
    stepAll: undefined,
    controlledValues: undefined,
    uploadedAttachments: [],
    individualParticipation: [],
    travelExpense: undefined,
    completionCertificate: undefined,
    examCasesCertificate: undefined,
};

// Reducer function
const formReducer = (state: FormContextState, action: FormContextAction): FormContextState => {
    switch (action.type) {
        case 'STEP1':
            return {
                ...state,
                step1: action.payload?.step1,
            };
        case 'STEP2':
            return {
                ...state,
                step2: action.payload?.step2,
            };
        case 'STEP3':
            return {
                ...state,
                step3: action.payload?.step3,
            };
        case 'STEP4':
            return {
                ...state,
                step4: action.payload?.step4,
            };
        case 'STEPALL': {
            const mergeSteps = {
                ...state?.step2,
                ...state?.step3,
                ...state?.step4,
            };
            const step1 = { step1: state?.step1 };
            const stepAllData: StepAllData = { ...step1, ...mergeSteps };
            return {
                ...state,
                stepAll: stepAllData,
            };
        }
        case 'CONTROLLED_VALUES':
            return {
                ...state,
                controlledValues: action.payload?.controlledValues,
            };
        case 'UPLOADED_ATTACHMENTS':
            return {
                ...state,
                uploadedAttachments: action.payload?.uploadedAttachments || [],
            };
        case 'INDIVIDUAL_PARTICIPATION':
            return {
                ...state,
                individualParticipation: action.payload?.individualParticipation || [],
            };
        case 'UPDATE_TRAVEL_EXPENSE': {
            return {
                ...state,
                travelExpense: action.payload?.travelExpense,
            };
        }
        case 'UPDATE_COMPLETION_CERTIFICATE': {
            return {
                ...state,
                completionCertificate: action.payload?.completionCertificate,
            };
        }
        case 'UPDATE_EXAM_CASES_CERTIFICATE': {
            return {
                ...state,
                examCasesCertificate: action.payload?.examCasesCertificate,
            };
        }
        case 'CLEAR_TRAVEL_COSTS':
            return {
                ...state,
                travelExpense: undefined,
            };
        case 'CLEAR_COMPLETION_CERTIFICATE':
            return {
                ...state,
                completionCertificate: undefined,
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