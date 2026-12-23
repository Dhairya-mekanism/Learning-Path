import fs from 'node:fs';
import {Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';

const readStream = fs.createReadStream('input.csv',{
    encoding: 'utf-8',
});

const upperTransform = new Transform({
    transform(chunk,encoding,callback){
        const modified = chunk.toString().toUpperCase()
        callback(null,modified);
    }
});

const writeStream = fs.createWriteStream('output.csv')

try{
    pipeline(readStream,upperTransform,writeStream);
    console.log('done');
    console.log(process.memoryUsage());
} catch(err){
    console.err(err.message);
}