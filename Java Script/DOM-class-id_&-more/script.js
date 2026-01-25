let boxes = document.getElementsByClassName("box")
console.log(boxes)

boxes[3].style.backgroundColor="orange"//here 2 is the index number 
boxes[3].style.color="white"

// if we need to change properties of specific box irrespective of class name the we use ID
document.getElementById("red").style.backgroundColor="red"

//QuerySelector

// document.querySelector(".box").style.backgroundColor="green" 
//Only chages the properties of the element which matches first

// console.log(document.querySelectorAll(".box"))

// to apply qurey for all the elements in the specific  class then we use for loop

document.querySelectorAll(".box").forEach (e =>{
    e.style.backgroundColor="red"
})

// console.log(document.getElementsByTagName("div"))
//gives the nodes which are named with specific name

// console.log(document.getElementsByName("kk"))
//accessed  with the name

//matches
e= document.getElementsByTagName("div")

// console.log(e[2].matches("#red"))

//contain
console.log(document.querySelector(".container").contains(e[2]))
console.log(document.querySelector(".container").contains("body"))
