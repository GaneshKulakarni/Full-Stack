//  let x=10;
// const y="hello"
// console.log(x+y)

// var gretting ="Hi"
// var gretting ="Hello"
// gretting = "HEy"

// if(true){
//     var functionVar ="I am var";
// }
// console.log(functionVar);

// //for let

// let message = "Good Morning"
// message = "Good afternoon"
// console.log(message)

// if(true){
//     let blockVar = "I am let";
// }
// console.log(blockVar);

// function greet(a,b){
//     console.log(`Hello ${a} Interpreter Contributer ${b}`);
// }
// greet("sai","internshipper")


// const url="https://geek-jokes.sameerkumer.website/api?format=json";

// fetch(url)
// .then(response=>reponse)

// .catch(error=>{
//     console.log(error);
// })
// console.log("Fetching done!");

// const myPromise = new Promise((resolve , reject)=>{

//  let result = true;


//   if (result == true) {
//     myResolve("OK");
//   } else {
//     myReject("Error");
//   }

// });
// myPromise.then(x => myDisplay(x), x => myDisplay(x));

// const myPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("Promise Reolved");
//         })
//     })
// }
// myPromise().then(message=>{
//     console.log(message);
// });

// const url ="   "

// const loadjoke = async()=>{
//     const rsponse = awit fetch(url);
//     const data = await reponse.json();
//     console.log(data);
// };
// loadjoke();  


//13/12/20205

// function greetring(){
//     console.log("Maaraaa Maaraa");
// }

// let button = document.getElementById("btn");
// button.onclick=function(){
//     console.log("you clicked me");
// };

// let greetbtn = document.getElementById("btn");

// greetbtn.addEventListener("click",function(){
//     console.log("Maaraa Maara");
// });

let inputEle = document.createElement("input");

function printKeydown(){
    console.log(event.target.value);
}

inputEle.addEventListener("keydown",printKeydown);
document.body.appendChild(inputEle);