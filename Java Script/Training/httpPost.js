const https = require('https');

const postData = JSON.stringify({
    title : 'Node Post',
    body : 'Learning HTTP Client',
    userId:1
});
const options ={
    hostname: 'jsonplaceholder.typicode.com',
    path:'/posts',
    methods:'POST',
    headers : {
        'Content-Type': 'applications/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};
const req = https.request(options,(res)=>{
    let data = '';

    res.on('data',chunk=>{
        data+=chunk;
    });
    res.on('end',()=>{
        console.log('Response:',data);
    });

});

req.on('error',(err)=>{
    console.error('Error:',err);

});

req.write(postData);
req.end();