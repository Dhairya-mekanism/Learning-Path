const { add, multiply, greet } = require("./math");
const fs = require("fs");
const path = require("path");

console.log(greet("Dhairya"));
console.log("2 + 3 =", add(2, 3));
console.log("4 * 5 =", multiply(4, 5));

const infoFile = path.join(__dirname, "cjs-test.txt");
fs.writeFileSync(infoFile, "Written from CommonJS!\n", "utf-8");
console.log("Saved file to:", infoFile);