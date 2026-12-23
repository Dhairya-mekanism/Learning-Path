import fs from 'node:fs';

const data = fs.readFileSync('input.csv','utf-8');
const parsed = data.split('\n');

parsed.map((data)=>{
    const u = data.toUpperCase();
    fs.appendFileSync('output1.csv', `${u} \n`);
});

console.log(process.memoryUsage());
