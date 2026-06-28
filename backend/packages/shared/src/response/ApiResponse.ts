export const successResponse = (
    data: unknown,
    message = "Success"
) => {

    return {

        success: true,

        message,

        data
    };
};

export const errorResponse = (
    message: string
) => {

    return {

        success: false,

        message
    };
};

export class ApiResponse<T> {

    constructor(
        public readonly success: boolean,
        public readonly message: string,
        public readonly data?: T
    ) {}
}