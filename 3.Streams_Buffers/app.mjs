import fs from 'node:fs';
import {Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';

fs.writeFileSync('input.txt', 'first line\nsecond line\nthird line\nfourth\nfifth line\n');

const readStream = fs.createReadStream('input.txt',{
    encoding:'utf-8',
    highWaterMark: 16,
});

const upperTransform = new Transform ({
    transform(chunk, encoding, callback){
        const modified= chunk.toString().toUpperCase();
        callback(null,modified)
    },
});

const writeStream = fs.createWriteStream('output.txt',{
    highWaterMark:16,
});

writeStream.on('drain',()=>{
    console.log('--> Backpressure cleared (drain event fires)');
});

try {
    await pipeline(readStream, upperTransform, writeStream);
    console.log("Done check output.txt");
} catch(err){
    console.error('pipeline failes:', err.message);
}