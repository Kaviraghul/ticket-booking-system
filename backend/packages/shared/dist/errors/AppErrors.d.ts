export declare class AppError extends Error {
    readonly statusCode: number;
    constructor(statusCode: number, message: string);
}
