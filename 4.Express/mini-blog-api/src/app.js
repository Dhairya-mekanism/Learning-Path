import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import morgan from 'morgan';
import router from './routes/postRoutes.js';
import {AppError} from './utils/AppError.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = 3000;

morgan.token('timestamp', () => new Date().toISOString());

const accessLogStream = fs.createWriteStream(path.join(process.cwd(),'access.log'), {
    flags:'a',
});

app.use(morgan(':timestamp :method :url :status - :response-time ms'));
app.use(morgan('combined',{stream: accessLogStream}));

app.use(express.json());

app.use('/api/posts', router);

app.use((req,res,next)=>{
    next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
});

app.use(errorHandler);

app.listen(PORT, ()=> {
    console.log(`Server running on http://localhost:${PORT}`);
});

