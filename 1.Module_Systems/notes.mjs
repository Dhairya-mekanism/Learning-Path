import EventEmitter from 'node:events';
import fs from 'node:fs';

const emitter = new EventEmitter();

emitter.on('fileCreated', (content)=>{
    fs.writeFile('notes.txt', content, "utf-8", (err)=>{
        if(err) return console.error(err);
        emitter.emit('fileRead');
    })
});

emitter.on('fileRead', ()=>{
    fs.readFile('notes.txt','utf-8',(err,data)=>
    {
        if (err) return console.error(err);
        const lines = data.split('\n').length;
        emitter.emit('lineCount',lines);
    })
});

emitter.on('lineCount', (count)=>{
    console.log(`Total lines: ${count}`);
});

const content = (process.argv[2] || "line\nline\nine").replaceAll('\\n','\n');

emitter.emit('fileCreated', content);
