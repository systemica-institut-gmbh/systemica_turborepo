"use client";

import React, { createContext, useReducer, ReactNode } from "react";
import { ResourceStep } from '@app-types/resource';
import { SocialNetworkStep } from '@app-types/social-network';
import { SporlAnalysisStep } from '@app-types/sporl-analysis';
import { SystemAnalysisStep } from '@app-types/system-analysis';
import { BiographicalTimelineStep } from "@app-types/biographical-timeline";

interface StepsState {
  step: number;
  stepName: string;
  step1?: ResourceStep | null;
  step2?: SocialNetworkStep | null;
  step3?: BiographicalTimelineStep | null;
  step4?: SporlAnalysisStep | null;
  step5?: SystemAnalysisStep | null;
  stepall?: any | null;
}

type StepsAction =
  | { type: 'STEP1'; payload: ResourceStep }
  | { type: 'STEP2'; payload: SocialNetworkStep }
  | { type: 'STEP3'; payload: BiographicalTimelineStep }
  | { type: 'STEP4'; payload: SporlAnalysisStep }
  | { type: 'STEP5'; payload: SystemAnalysisStep }
  | { type: 'STEPALL' }
  | { type: 'INITIAL_STATE' };

interface StepsContextType {
  state: StepsState;
  dispatch: React.Dispatch<StepsAction>;
}

const initialState: StepsState = {
  step: 0,
  stepName: '',
  step1: null,
  step2: null,
  step3: null,
  step4: null,
  step5: null,
  stepall: null,
};

export const StepsContext = createContext<StepsContextType>({
  state: initialState,
  dispatch: () => null,
});

const stepsReducer = (state: StepsState, action: StepsAction): StepsState => {
  switch (action.type) {
    case 'STEP1':
      return {
        ...state,
        step1: action.payload,
        step: 1,
        stepName: action.payload.stepName,
      };
    case 'STEP2':
      return {
        ...state,
        step2: action.payload,
        step: 2,
        stepName: action.payload.stepName,
      };
    case 'STEP3':
      return {
        ...state,
        step3: action.payload,
        step: 3,
        stepName: action.payload.stepName,
      };
    case 'STEP4':
      return {
        ...state,
        step4: action.payload,
        step: 4,
        stepName: action.payload.stepName,
      };
    case 'STEP5':
      return {
        ...state,
        step5: action.payload,
        step: 5,
        stepName: action.payload.stepName,
      };
    case 'STEPALL': {
      const mergeSteps = {
        ...state.step2,
        ...state.step3,
        ...state.step4,
        ...state.step5,
      };
      const step1 = { step1: state.step1 };
      return {
        ...state,
        stepall: { ...step1, ...mergeSteps },
      };
    }
    case 'INITIAL_STATE':
      return initialState;
    default:
      return state;
  }
};

interface StepsProviderProps {
  children: ReactNode;
}

export const StepsProvider = ({ children }: StepsProviderProps) => {
  const [state, dispatch] = useReducer(stepsReducer, initialState);

  return (
    <StepsContext.Provider value={{ state, dispatch }}>
      {children}
    </StepsContext.Provider>
  );
};
