import path from 'node:path'
import {fileURLToPath} from 'node:url';
import {readFilePromise} from './reader.mjs';

const fileName = fileURLToPath(import.meta.url);
const dirname = path.dirname(fileName);
const files = ['file1.txt','file2.txt','file3.txt','file4.txt','file5.txt'];

const promises = files.map((file)=> readFilePromise(path.join(dirname,file)));

try{
const results = await Promise.all(promises);
console.log('all:',results)
}
catch(err){
    console.log('promise.all error', err.message);
}

const results = await Promise.allSettled(promises);
console.log('allSettled:')
results.forEach((result)=>{
    if(result.status === 'rejected'){
        console.log(result.reason.message)
    }else{
        console.log(result.value)
    }
})

