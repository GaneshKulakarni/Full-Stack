const fs= require("fs");
fs.writeFileSync('example.txt',"Hello",'utf8')
const data = fs.readFileSync('example.txt','utf8')
console.log(data)