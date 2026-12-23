import fs from 'node:fs';

export function readFileCallback(filePath, callback){
    fs.readFile(filePath,'utf-8', (err, data)=>{
        if(err) return callback(err);
        return callback(null,data);
    })
}

export function readFilePromise(filePath){
    
    return new Promise((resolve,reject)=>{
        fs.readFile(filePath, 'utf-8', (err,data)=>{
            if (err) return reject(err)
            return resolve(data)
    })
})
}