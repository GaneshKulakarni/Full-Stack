//Tasks 

//check whether the given number is divisible by 5 or not

// let x=prompt("enter teh number ");
// if(x%5==0){
//     alert("the given number is divisible 5");
// }
// else{
//     alert("the give number is not divisible 5" );
// }

// Even or Odd

// for(let i=0;i<=100;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// Odd numbers

// for(let i=0;i<=100;i++){
//     if(i%2!=0){
//         console.log(i);
//     }
// }

// Grade prediction

// let x=prompt("enter the Marks:")
// if(x>=90 && x<=100){
//     alert("You have acquired A Grade")
// }
// else if(x>=800 && x<90){
//     alert("You have acquired B Grade")
// }
// else if(x>=70 && x<80){
//     alert("You have acquired C Grade")
// }
// else if(x>=60 && x<70){
//     alert("You have acquired D Grade")
// }
// else if(x>=50 && x<60){
//     alert("You have acquired E Grade")
// }
// else {
//     alert("You are failed")
// }

//Prime Number

// let y = prompt("enter the number: ")

// if (y <= 1) {
//     alert("it not a  prime number");
// }
// let prime = true;
//  isPrime(y);

// if (prime) {
//     alert("it a prime number");
// }
// else {
//     alert("it not a prime number");

// }
// function isPrime(y){
//     for (let i = 2; i <= Math.sqrt(y); i++) {
//         if (y % i === 0) {
//             prime = false;
//         }
//     }
// }

// tables printing

let x=prompt("enter the table");

for(let i=0;i<=10;i++){
    console.log(`${x} x ${i}=${i*x}`);
}