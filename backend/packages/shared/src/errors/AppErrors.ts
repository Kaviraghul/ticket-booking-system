export class AppError extends Error {

    constructor(
        public readonly statusCode: number,
        message: string
    ) {
        super(message);

        Error.captureStackTrace(this, this.constructor);
    }
}