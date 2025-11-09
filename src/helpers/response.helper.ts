import { HTTP_CODE, RESPONSE_CODE, RESPONSE_MESSAGE } from "@/constant/response.constant.js";


export interface ApiResponse<T> {
    success: boolean;
    http_code: number;
    response_code: string;
    message: string;
    data: T | null;
}

export const ok = <T>(
    data: T,
    message: string = RESPONSE_MESSAGE.SUCCESS,
    responseCode: string = RESPONSE_CODE.SUCCESS
    ): ApiResponse<T> => ({
    success: true,
    http_code: HTTP_CODE.OK,
    response_code: responseCode,
    message: message,
    data: data,
});


export const fail = (
    message: string = RESPONSE_MESSAGE.FAILED,
    responseCode: string = RESPONSE_CODE.BUSINESS_ERROR
    ): ApiResponse<null> => ({
    success: false,
    http_code: HTTP_CODE.OK,
    response_code: responseCode,
    message: message,
    data: null,
});

export const error = (
    message: string = RESPONSE_MESSAGE.ERROR,
    httpCode = HTTP_CODE.INTERNAL_ERROR
    ): ApiResponse<null> => ({
    success: false,
    http_code: httpCode,
    response_code: RESPONSE_CODE.SYSTEM_ERROR,
    message: message,
    data: null,
});

