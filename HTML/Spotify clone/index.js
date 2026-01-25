console.log("welcome to spotify");

let songIndex=0;
let audioElement=new Audio('song/1.mp3');
let masterplay=document.getElementById('masterplay');
let myProgessBar=document.getElementById('myProgessBar');
let gif=document.getElementById('gif');

let Songs=[
    {Songname:"Na Na Hyrana",filenPath:"song/1.mp3",coverPath:"covers/1.jpeg"},
    {Songname:"Toofaan",filenPath:"song/2.mp3",coverPath:"covers/2.jpeg"},
    {Songname:"Bujji thalli",filenPath:"song/3.mp3",coverPath:"covers/3.jpeg"},
    {Songname:"Dhoop",filenPath:"song/4.mp3",coverPath:"covers/4.jpeg"},
    {Songname:"Fear",filenPath:"song/5.mp3",coverPath:"covers/5.jpeg"},
    {Songname:"Hileso Hilesaa",filenPath:"song/6.mp3",coverPath:"covers/6.jpeg"},
    {Songname:"One More Time",filenPath:"song/7.mp3",coverPath:"covers/7.jpeg"},
    {Songname:"Premalo",filenPath:"song/8.mp3",coverPath:"covers/8.jpeg"},
    {Songname:"Red Sea",filenPath:"song/9.mp3",coverPath:"covers/9.jpeg"},
]
//audioPlay.play();
spngItem.forEach((element,i)=>{
    console.log(element,i);
    element.getElementsByTagName('img')[0].src=songs[i].filenPathPath;

})


//Handle play/pause click
masterplay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-pause-circle');
        gif.style.opacity=1;
    }
    else{
        audioElement.pause();
        masterplay.classList.remove('fa-pause-circle');
        masterplay.classList.add('fa-circle-play');
        gif.style.opacity=0;
    }
})
//Listen to Events
audioElement.addEventListener('timeupdate',()=>{
    // Update progress bar
    let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    myProgessBar.value = progress;
})
//Update seekbar
myProgessBar.addEventListener('change',()=>{
    audioElement.currentTime = (myProgessBar.value * audioElement.duration)/100;
})