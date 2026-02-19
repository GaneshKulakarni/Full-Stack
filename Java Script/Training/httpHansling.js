const http =require('http');
http.get('http://example.com',(res)=>{
    console.log('status',res.statusCode);
    console.log('Headers:',res.headers);

    res.on('data',chuck=>{
        console.log('chucks:',chuck.toString());
    })
});
