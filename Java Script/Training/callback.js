// function add(a,b){
//     return a+b
// }

// function sub(a,b){
//     return a-b;
// }

// function mul(a,b){
//     return a*b;
// }

// function div(a,b){
//     return a/b;
// }

// function calc(a,b,callback){{}
//     return callback(a,b);
// }

// console.log(calc(10,30,sub))


function add(a,b,callback){
    callback(a+b);
}
function sub(a,b,callback){
    callback(a-b);
    
}
function mul(a,b,callback){
    callback(a*b);

}


function calc(a,b){
    add(a,b,(addResult)=>{
        console.log("Additon:",addResult);
    
        sub(addResult,b,(subResult)=>{
             console.log("Subtraction:",subResult);

           mul(subResult,b,(mulResult)=>{
              console.log("Multiplication:",mulResult);
           });
        });
    });
}

calc(10,30)