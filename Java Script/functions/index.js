const add = function(a,b){
    return a+b;;
};
console.log.log("Sum is: " + add(5, 3));
const mul =(a,b) => a*b;
console.log("Product is: " + mul(5, 3));

//IIFE
(function(a,b){
    console.log("Sum is: " + (a+b));
})(5,3);
//object

let student={
    name:"John",
    age:21,
    grade:"A",
};
console.log("Student Name: " + student.name);
console.log("Student Age: " + student.age);

//cosntructor
let studdnt1=new Object();
student1.name="Jane";
student1.age=22;
console.log("Student Name: " + student1.name);

//string literal

let name = "Alice";
console.log(`hello ther this is${name}`);