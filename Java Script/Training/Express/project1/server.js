const express = require("express");

const app= express();//to create app
const port = 3000;

//route
app.get("/",(req,res)=>{

    res.send("Hello World");

});
//to start server 
app.listen(port, ()=> console.log(`Example app listening on port ${port}`));
