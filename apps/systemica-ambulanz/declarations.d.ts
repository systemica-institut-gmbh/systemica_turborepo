// This file must be a module to work with modern TypeScript
export {};
declare module "react" {
    declare namespace JSX {
        interface IntrinsicElements {
            "systemica-patient-onboarding": any;
            "systemica-calendar": any;
        }
    }
}

export {};
