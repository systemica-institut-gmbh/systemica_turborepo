'use client';

import React, { createContext, useReducer, ReactNode } from 'react';
import {
    ControlledValues,
    FormStep,
    IndividualParticipation,
    TravelExpenseData,
    CompletionCertificateFormData,
    ExamCasesCertificateFormData,
    Step2Data,
    Step3Data,
    Step4Data,
    StepAllData
} from "@app-types/forms";

// Form context state interface
interface FormState {
    step1?: FormStep;
    step2?: Step2Data; // Proper type for step2 data
    step3?: Step3Data; // Proper type for step3 data
    step4?: Step4Data; // Proper type for step4 data
    stepAll?: StepAllData; // Merged step data for preview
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
    | 'STEP2' // Added for step2
    | 'STEP3' // Added for step3
    | 'STEP4' // Added for step4
    | 'STEPALL' // Added for stepall
    | 'CONTROLLED_VALUES'
    | 'UPLOADED_ATTACHMENTS' // UPLOADED_ANLAGEN
    | 'INDIVIDUAL_PARTICIPATION' // INDIVIDUELLE_TEILNAHME
    | 'UPDATE_TRAVEL_EXPENSE' // UPDATE_REISEKOSTEN (travel expense updates)
    | 'UPDATE_COMPLETION_CERTIFICATE' // UPDATE_ABSCHLUSSBESCHEINIGUNG
    | 'UPDATE_EXAM_CASES_CERTIFICATE' // UPDATE_PRUEFUNGSFAELLEBESCHEINIGUNG
    | 'CLEAR_TRAVEL_COSTS' // Added for clearing travel costs
    | 'CLEAR_COMPLETION_CERTIFICATE'; // Added for clearing completion certificate

// Form context action interface
interface FormAction {
    type: FormActionType;
    payload?: {
        step1?: FormStep;
        step2?: Step2Data; // Proper type for step2 data
        step3?: Step3Data; // Proper type for step3 data
        step4?: Step4Data; // Proper type for step4 data
        stepAll?: StepAllData; // Merged step data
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
const formReducer = (state: FormState, action: FormAction): FormState => {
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