console.log("welcome to spotify");

let songIndex = 0;
let audioElement = new Audio('song/1.mp3');
let masterplay = document.getElementById('masterplay');
let myProgressBar = document.getElementById('myProgessBar');
let gif = document.getElementById('gif');
let songItems = document.getElementsByClassName('SongItem');
let masterSongName = document.querySelector('.songinfo');

// Debug logs
console.log("Master Play Element:", masterplay);
console.log("Progress Bar Element:", myProgressBar);
console.log("GIF Element:", gif);
console.log("Number of Song Items:", songItems.length);

let Songs = [
    {songName:"Na Na Hyrana", filePath:"song/1.mp3", coverPath:"covers/1.jpg"},
    {songName:"Toofaan", filePath:"song/2.mp3", coverPath:"covers/2.jpg"},
    {songName:"Bujji thalli", filePath:"song/3.mp3", coverPath:"covers/3.jpeg"},
    {songName:"Doph", filePath:"song/4.mp3", coverPath:"covers/4.jpeg"},
    {songName:"Fear", filePath:"song/5.mp3", coverPath:"covers/5.jpeg"},
    {songName:"Hileso Hilesaa", filePath:"song/6.mp3", coverPath:"covers/6.jpeg"},
    {songName:"One More Time ", filePath:"song/7.mp3", coverPath:"covers/7.jpeg"},
    {songName:"Premaloo", filePath:"song/8.mp3", coverPath:"covers/8.jpg"},
    {songName:"Red Sea", filePath:"song/9.mp3", coverPath:"covers/9.jpeg"},
]

// Update song items with correct information
Array.from(songItems).forEach((element, i)=>{ 
    console.log(`Updating song ${i}:`, Songs[i]);
    element.getElementsByTagName("img")[0].src = Songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = Songs[i].songName; 
})

// Function to make all play buttons show play icon
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-circle-play');
    });
}

// Function to update song info and gif visibility
const updateSongInfo = (songName, isPlaying = true) => {
    // Update the song name
    document.getElementById('masterSongName').innerText = songName;
    
    // Handle the gif visibility
    const gifElement = document.getElementById('gif');
    if (isPlaying) {
        gifElement.style.display = 'inline-block';
        gifElement.style.opacity = '1';
    } else {
        gifElement.style.display = 'none';
        gifElement.style.opacity = '0';
    }
}

// Function to update play/pause icons
const updatePlayPauseIcons = (isPlaying) => {
    if (isPlaying) {
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-pause-circle');
        // Update the current song's play button
        if (songIndex >= 0) {
            const currentSongButton = document.getElementById(songIndex.toString());
            if (currentSongButton) {
                currentSongButton.classList.remove('fa-circle-play');
                currentSongButton.classList.add('fa-pause-circle');
            }
        }
    } else {
        masterplay.classList.remove('fa-pause-circle');
        masterplay.classList.add('fa-circle-play');
        // Update the current song's play button
        if (songIndex >= 0) {
            const currentSongButton = document.getElementById(songIndex.toString());
            if (currentSongButton) {
                currentSongButton.classList.remove('fa-pause-circle');
                currentSongButton.classList.add('fa-circle-play');
            }
        }
    }
}

//Handle play/pause click for master play button
masterplay.addEventListener('click', ()=>{
    console.log("Play button clicked");
    if(audioElement.paused || audioElement.currentTime <= 0){
        console.log("Playing audio");
        audioElement.play();
        updatePlayPauseIcons(true);
        updateSongInfo(Songs[songIndex].songName, true);
    }
    else{
        console.log("Pausing audio");
        audioElement.pause();
        updatePlayPauseIcons(false);
        updateSongInfo(Songs[songIndex].songName, false);
    }
})

//Handle play/pause for individual song items
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        const clickedIndex = parseInt(e.target.id);
        
        // If clicking the same song that's currently playing
        if (clickedIndex === songIndex) {
            if (audioElement.paused) {
                // Resume playing current song
                audioElement.play();
                updatePlayPauseIcons(true);
                updateSongInfo(Songs[songIndex].songName, true);
            } else {
                // Pause current song
                audioElement.pause();
                updatePlayPauseIcons(false);
                updateSongInfo(Songs[songIndex].songName, false);
            }
        } else {
            // Play a different song
            makeAllPlays();
            songIndex = clickedIndex;
            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-pause-circle');
            audioElement.src = Songs[songIndex].filePath;
            updateSongInfo(Songs[songIndex].songName, true);
            audioElement.currentTime = 0;
            audioElement.play();
            updatePlayPauseIcons(true);
        }
    });
});

//Listen to Events
audioElement.addEventListener('timeupdate', ()=>{ 
    let progress = parseInt((audioElement.currentTime/audioElement.duration)* 100); 
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

// Next button handler
document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= Songs.length - 1){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
    audioElement.src = Songs[songIndex].filePath;
    updateSongInfo(Songs[songIndex].songName, true);
    audioElement.currentTime = 0;
    audioElement.play();
    makeAllPlays();
    updatePlayPauseIcons(true);
});

// Previous button handler
document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex <= 0){
        songIndex = Songs.length - 1;
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = Songs[songIndex].filePath;
    updateSongInfo(Songs[songIndex].songName, true);
    audioElement.currentTime = 0;
    audioElement.play();
    makeAllPlays();
    updatePlayPauseIcons(true);
});
