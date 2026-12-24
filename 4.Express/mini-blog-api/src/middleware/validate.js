import {AppError} from '../utils/AppError.js';

export function validate(schema){
    return(req,res,next)=>{
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });

        if(!result.success) {
            const messages = result.error.issues
            .map((issue)=> `${issue.path.slice(1).join('o')}: ${issue.message}`)
            .join(',');
            return next(new AppError(`Validate failed - ${messages}`, 400));
        }

        req.validated = result.data;
        next();
    };
}