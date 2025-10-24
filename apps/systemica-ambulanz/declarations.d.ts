// This file must be a module to work with modern TypeScript
export {};

declare global {
    namespace JSX {
        interface IntrinsicElements {
            "systemica-patient-onboarding": any;
            "systemica-calendar": any;
        }
    }
}
