const fs = require('fs')

fs.writeFile('example.txt','Hello','utf8',(err)=>{
    if(err){
        console.log('Error writing files:',err)
        return; 
    }
    fs.readFile('example.txt','utf8',(err,data)=>{
        if(err){
            console.log('error reading file:',err);
        }
    })
    console.log(data);
})
