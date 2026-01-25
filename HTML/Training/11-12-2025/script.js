let h1Element = document.createElement("h1");
h1Element.textContent = "MRDU";

let containerElement = document.getElementById("myContainer");
containerElement.appendChild(h1Element);

let btnElement = document.createElement("button");
btnElement.textContent = "Change Heading";
containerElement.appendChild(btnElement);
btnElement.onclick = function(){
    h1Element.textContent= "Ganesh"
};
let btnElement1 = document.createElement("button");
btnElement1.textContent = "Change color";
btnElement1.style.backgroundColor="red";
containerElement.appendChild(btnElement1);

btnElement1.onclick = function(){
   btnElement1.style.backgroundColor="powderblue";
    h1Element.style.color="green"
    btnElement.style.backgroundColor="yellow";
};