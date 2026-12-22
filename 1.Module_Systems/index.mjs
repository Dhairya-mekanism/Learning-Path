import {log} from "./practice.js"

const args = process.argv.slice(2);
const level = args[0];
const message = args[1];
const appName = process.env.APP_NAME || "default app";


if(!message){
    console.error("Usage: node --env-file=.env index.mjs <LEVEL> <MESSAGE>");
    process.exit(1)
}
else{
    log(level,message,appName);
}