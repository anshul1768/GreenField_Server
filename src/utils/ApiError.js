// class ApiError extends Error{
//     constructor(statusCode,message,error){
//         statusCode=this.statusCode;
//         message=this.message;
//         error=this.error;
//     }
// }

// export  {ApiError};

class ApiError extends Error {
    constructor(statusCode, message, error = []) {
        super(message);

        this.statusCode = statusCode;
        this.message = message;
        this.error = error;
        this.success = false;

        Error.captureStackTrace(this, this.constructor);
    }
}

export { ApiError };
