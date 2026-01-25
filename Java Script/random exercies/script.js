// <---MY Solution ---->



// const colors = ["pink","red","blue","orange","powderblue","green","white","black"];

// function getrandom(){
//     const randomInx =Math.floor(Math.random()*colors.length);
//     return colors[randomInx];
// }
// const boxes= document.querySelectorAll('.box');

// boxes.forEach(box=>{
//     const textColor =getrandom();
//     const backgroundColor =getrandom();

//     box.style.color =textColor;
//     box.style.backgroundColor = backgroundColor;
// });


// <---Code With Harry--->

let boxes = document.querySelector(".container").children

function getrandomColor(){
    let val1=Math.ceil(Math.random()*255)
    let val2=Math.ceil(Math.random()*255)
    let val3=Math.ceil(Math.random()*255)
    return `rgb(${val1},${val2},${val3})`

}
Array.from(boxes).forEach(e=>{
    e.style.backgroundColor=getrandomColor();
    e.style.color=getrandomColor();

})

