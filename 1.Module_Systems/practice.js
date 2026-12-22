import EventEmitter from 'node:events';
import fs from 'node:fs';

const emitter = new EventEmitter();

emitter.on("log",(level,message,appName)=>{
    const line = `[${new Date().toISOString()}] [${appName}] [${level}] ${message}\n`;
    console.log(line.trim());
    
    fs.appendFile('app.log', line, (err)=>{
    if(err) console.error('File write failed:', err.message);
    });
});

export function log(level, message,appName){
    emitter.emit("log", level, message, appName);
}


