const url = require('url')

// const myUrl = "https://example.co/shop?item=phone&price=10000";

// const parsedUrl = url.parse(myUrl,true);
// console.log(parsedUrl);
// console.log(parsedUrl.hostname)
// console.log(parsedUrl.pathname)
// console.log(parsedUrl.query)
// console.log(parsedUrl.portname)

const myUrl = new URL("https://example.co/shop?item=phone&price=10000")

console.log(myUrl.protocol);
console.log(myUrl.host);
console.log(myUrl.hostname);
console.log(myUrl.port);
console.log(myUrl.pathname);

console.log(myUrl.searchParams.get('item'));
console.log(myUrl.searchParams.get('price'));

