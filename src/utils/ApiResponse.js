// class ApiResponse{
//     constructor(res,statusCode,message,data){
//         data=this.data;
//         res=this.res;
//         statusCode=this.statusCode,
//         message=this.message
//     }
// }

// export  {ApiResponse};

class ApiResponse {
    constructor(statusCode, message, data = []) {
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.success = statusCode < 400;
    }
}

export { ApiResponse };
