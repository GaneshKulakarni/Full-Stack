const querystring =require('querystring');

// const qs = 'category=books&price=100';
// const parsedData = querystring.parse(qs);

// console.log(parsedData);

const obj ={
    category :'books',
    price :500
};
const qs= querystring.stringify(obj);
console.log(qs);