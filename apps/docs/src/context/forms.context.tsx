'use client';

import React, { createContext, useReducer, ReactNode } from 'react';
import { ControlledValues, FormStep, IndividualParticipation, TravelExpenseData, CompletionCertificateFormData, ExamCasesCertificateFormData } from "@app-types/forms";

// Form context state interface
interface FormState {
    step1?: FormStep;
    controlledValues?: ControlledValues;
    uploadedAttachments?: File[]; // uploadedAnlagen
    individualParticipation?: IndividualParticipation[]; // individuelleTeilnhme
    travelExpense?: TravelExpenseData; // Reisekosten (travel expense data)
    completionCertificate?: CompletionCertificateFormData; // Abschlussbescheinigung
    examCasesCertificate?: ExamCasesCertificateFormData; // Prüfungsfällebescheinigung
}
// Form context action types
type FormActionType =
    | 'STEP1'
    | 'CONTROLLED_VALUES'
    | 'UPLOADED_ATTACHMENTS' // UPLOADED_ANLAGEN
    | 'INDIVIDUAL_PARTICIPATION' // INDIVIDUELLE_TEILNAHME
    | 'UPDATE_TRAVEL_EXPENSE' // UPDATE_REISEKOSTEN (travel expense updates)
    | 'UPDATE_COMPLETION_CERTIFICATE' // UPDATE_ABSCHLUSSBESCHEINIGUNG
    | 'UPDATE_EXAM_CASES_CERTIFICATE'; // UPDATE_PRUEFUNGSFAELLEBESCHEINIGUNG

// Form context action interface
interface FormAction {
    type: FormActionType;
    payload: {
        step1?: FormStep;
        controlledValues?: ControlledValues;
        uploadedAttachments?: File[]; // uploadedAnlagen
        individualParticipation?: IndividualParticipation[]; // individuelleTeilnhme
        travelExpense?: TravelExpenseData; // Reisekosten (travel expense data)
        completionCertificate?: CompletionCertificateFormData; // Abschlussbescheinigung
        examCasesCertificate?: ExamCasesCertificateFormData; // Prüfungsfällebescheinigung
    };
}

// Form context interface
interface FormContextType {
    state: FormState | null;
    dispatch: (action: FormAction) => void;
}

// Initial state
const initialState: FormState = {
    step1: undefined,
    controlledValues: undefined,
    uploadedAttachments: [],
    individualParticipation: [],
    travelExpense: undefined,
    completionCertificate: undefined,
    examCasesCertificate: undefined,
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
        case 'UPDATE_TRAVEL_EXPENSE': {
            return {
                ...state,
                travelExpense: action.payload.travelExpense,
            };
        }
        case 'UPDATE_COMPLETION_CERTIFICATE': {
            return {
                ...state,
                completionCertificate: action.payload.completionCertificate,
            };
        }
        case 'UPDATE_EXAM_CASES_CERTIFICATE': {
            return {
                ...state,
                examCasesCertificate: action.payload.examCasesCertificate,
            };
        }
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