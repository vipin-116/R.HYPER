//core-demo.js

const fs =require("fs");
const path =require("path");
const os=require("os");
//create a text file
fs.writeFileSync("sample.txt", "Hello Ashif");
console.log('File written successfully.');

// read a file
const data =fs.readFileSync("sample.txt","utf-8");
console.log("File Content:",data);

// path example
console.log("File extension",path.extname(__filename));
console.log("Directory name",path.dirname(__filename));