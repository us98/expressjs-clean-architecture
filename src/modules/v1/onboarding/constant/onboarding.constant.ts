// FEATURE CONST MAPPING
export const FEATURE = {
    ActionOnboarding: "Onboarding",
    ActionEditOnboarding: "ActionEditOnboarding",
    ActionDeleteOnboarding: "ActionDeleteOnboarding",
} as const;

// FEATURE ERROR MAPPING
export const ERROR = {
    E001: {errorCode: "E001", errorMessage: "Email Required"},
    E002: {errorCode: "E002", errorMessage: "Name Reqiored"}
} as const;