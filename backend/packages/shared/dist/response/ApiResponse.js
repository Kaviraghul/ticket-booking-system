"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponse = exports.errorResponse = exports.successResponse = void 0;
const successResponse = (data, message = "Success") => {
    return {
        success: true,
        message,
        data
    };
};
exports.successResponse = successResponse;
const errorResponse = (message) => {
    return {
        success: false,
        message
    };
};
exports.errorResponse = errorResponse;
class ApiResponse {
    success;
    message;
    data;
    constructor(success, message, data) {
        this.success = success;
        this.message = message;
        this.data = data;
    }
}
exports.ApiResponse = ApiResponse;
