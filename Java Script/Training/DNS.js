// The DNS module in the Node.js allows us to covert domain anmes like google.com into ip address 
// USing dns.lookup() we can find ip od any website  
 
// We can also retrive email servers using dns.resolverMx() and convert ip address back to domian using dns.reverse().
// This modules is usefuk in networking ,server dvelopment and other debugging internet connection issues 


/* dns.lookup()*/ 

// const dns = require('dns')
// const https = require('https');
// dns.lookup('ganeshkulakarni.vercel.app',(err,address)=>{
//     if(err) throw err;
//     console.log("ip address:",address);
// });


 const dns = require('dns').promises;
 

// dns.resolve4('google.com',(err,address)=>{
//     console.log("IPV4 address:",address);
// });

// dns.resolve6('google.com',(err,address)=>{
//     console.log("IPV4 address:",address);
// });

dns.resolveMx('gmail.com',(err,address)=>{
    console.log('Mail servers:',address);
});


dns.resolveTxt('google.com',(err,address)=>{
    console.log('TXT records:',address);
});


dns.reverse('8.8.8.8',(err,hostname)=>{
    console.log('Hostname:',hostname);
});

async function getIp() {
    const address=await dns.lookup('google.com');
    console.log(address);
}
getIp()