console.log('User clicks Netflix app');

process.nextTick(() => {
    console.log('Loading Netflix home page');
});

console.log('User clicks on a movie');

//
console.log("Start");

Promise.resolve().then(() => {
    console.log("Inside Promise");

},1000);

console.log("End");
//
setTimeout(() => {
    console.log('Movie started playing');
}, 2000);

//

const fs= require("fs")

console.log("Request movie list");

fs.readFile("./movie.txt",(err,data)=>{
    console.log("Movie list received");
});


console.log("End of the program");