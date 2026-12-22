import os from "node:os";
import path from "node:path";
import fs from "node:fs";

const cores = os.cpus().length;
const platform = os.platform();
const tram = os.totalmem()/(1024*1024*1024).toFixed(2);
const fram = os.freemem()/(1024*1024*1024).toFixed(2);

const summary = `System Info Report
Platform    : ${platform} 
CPU Cores   : ${cores}
Total Ram   : ${tram}
Free Ram    : ${fram}
Generated   : ${new Date().toISOString()}
`;

const folderpath = path.join("reports");
const filePath = path.join(folderpath, "system.txt");

fs.mkdirSync(folderpath, {recursive: true});

fs.writeFile(filePath, summary, "utf-8", (err)=>{
    if(err){
        return console.log(err);
    }
    console.log('Report Saved.')
});
