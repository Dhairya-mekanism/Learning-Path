import fs from 'node:fs';

const TOTAL_ROWS = 500000;
const roles = ['admin', 'manager','user'];

const writeStream = fs.createWriteStream('input.csv');
writeStream.write('id,name,email,role\n');

let i = 1;
function writeRows() {
    let ok = true;

    while (i <= TOTAL_ROWS && ok){
        const role = roles[i%roles.length];
        const line = `${i},User${i},user${i}@gmail.com,${role}\n`
        ok = writeStream.write(line);
        i++;
    }
    if (i<= TOTAL_ROWS){
    writeStream.once('drain',writeRows);
}else{
    writeStream.end();
}
}



writeStream.on('finish',()=>{
    console.log('Done');
});

writeStream.on('error', (err)=>{
    console.error('error:', err.message);
});

writeRows();

