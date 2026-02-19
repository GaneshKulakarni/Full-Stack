const http =require('http');

const server = http.createServer((req,res)=>{
    res.write('hellio i am from node.js');
    res.end();

});

server.listen(4000,()=>{
    console.log("server running on http://localhost:4000")
});