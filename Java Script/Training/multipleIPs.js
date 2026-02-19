const dns = require('dns');
dns.lookup('google.com',(err,address,family)=>{
    if(err) throw err;
    console.log("Address:",address);
    console.log("Family:",family);
});