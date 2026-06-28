export declare const successResponse: (data: unknown, message?: string) => {
    success: boolean;
    message: string;
    data: unknown;
};
export declare const errorResponse: (message: string) => {
    success: boolean;
    message: string;
};
export declare class ApiResponse<T> {
    readonly success: boolean;
    readonly message: string;
    readonly data?: T | undefined;
    constructor(success: boolean, message: string, data?: T | undefined);
}
