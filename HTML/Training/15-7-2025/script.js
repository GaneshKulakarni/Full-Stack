function main(name){
    console.log("hello there this is",name)
}
main(20);

let a=10;
let b="10";
console.log("a!=b:",a!=b)
console.log("a!==b:",a!==b)
console.log(a==b)
console.log(a===b)

let c=6,d=5;
let c1=c>d;
let c2=(c===d);
console.log(c1&&c2)

let fruit="apple"

switch(fruit){
    case "banana":
        console.log("Banana is $30/kg")
        break
    case "apple":
        console.log("Apple is $30/kg")
        break
    case "mango":
        console.log("mango is $30/kg")
        break
    case "beetroot":
        console.log("beetroot is $30/kg")
        break
    case "tomato":
        console.log("tomato is $30/kg")
        break
}