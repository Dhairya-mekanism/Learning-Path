export class AppError extends Error{
    constructor(message, statuscode = 500){
        super(message);
        this.statuscode = statuscode;
        this.status = `${statuscode}`.startsWith('4') ? 'fail' : 'error';
        Error.captureStackTrace(this,this.constructor);
    }
}