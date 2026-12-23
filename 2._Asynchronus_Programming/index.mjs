import path from 'node:path'
import {fileURLToPath} from 'node:url';
import {readFileCallback,readFilePromise} from './reader.mjs'

const fileName = fileURLToPath(import.meta.url);
const dirname = path.dirname(fileName);
const filePath = path.join(dirname, 'file1.txt');
const mf = path.join(dirname,'missing.txt');

readFileCallback(mf, (err, data)=>{
    if(err) return console.error('Callback error:', err.message);
    console.log('Callback Data:', data);
});

try{
    const data = await readFilePromise(mf);
    console.log('Promise Data:', data);
} catch(err){
    console.error('Promise error:', err.message)
}