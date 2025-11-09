export const HTTP_CODE = {
    OK: 200,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_ERROR: 500,
} as const;

export const RESPONSE_CODE = {
    SUCCESS: "00",
    VALIDATION_ERROR: "E001", // GENERAL VALIDATION ERROR
    UNAUTHORIZED: "E401", // UNAUTHORIZED
    FORBIDDEN: "E403",
    NOT_FOUND: "E404",
    BUSINESS_ERROR: "E099",
    SYSTEM_ERROR: "E999",
} as const;

export const RESPONSE_MESSAGE = {
    SUCCESS: "success",
    FAILED: "failed",
    ERROR: "error",

    BAD_REQUEST: "Invalid request data",
    UNAUTHORIZED: "Unauthorized access",
    FORBIDDEN: "You do not have permission to access this resource",
    NOT_FOUND: "Resource not found",
    INTERNAL_ERROR: "Internal server error occurred",
} as const;