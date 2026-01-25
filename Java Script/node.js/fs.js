const js = require("fs");

fstat.writeFile("notes.txt", "Hello World", (err) => {
    if(err){
        console.log("Error writing file:", err);
    }
     else{
        console.log("File written successfully");
     }   
});