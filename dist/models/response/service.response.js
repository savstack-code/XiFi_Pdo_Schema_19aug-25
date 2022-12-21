"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ServiceResponse {
    constructor() {
        this.success = false;
        this.result = {};
        this.statusCode = "400";
        this.errors = [];
    }
    setError(error, statusCode = "400") {
        this.errors.push(error);
        this.statusCode = statusCode;
        this.success = false;
        return this;
    }
    setSuccess(result) {
        if (result) {
            this.result = result;
        }
        this.success = true;
        this.statusCode = "200";
        return this;
    }
}
exports.ServiceResponse = ServiceResponse;
//# sourceMappingURL=service.response.js.map