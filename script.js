
let audioPlayer = document.getElementById("audioPlayer");

let songs = [
    "assets/song/song1.mp3",
    "assets/song/song2.mp3",
    "assets/song/song3.mp3",
    "assets/song/song4.mp3"
];

let currentSong = 0;


// CARD CLICK SE PLAY
function playSong(num){
    currentSong = num;
    audioPlayer.src = songs[num];
    audioPlayer.play();
}


// PLAY / PAUSE
function togglePlay(){
    if(audioPlayer.paused){
        audioPlayer.play();
    } else {
        audioPlayer.pause();
    }
}


// NEXT
function nextSong(){
    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    audioPlayer.src = songs[currentSong];
    audioPlayer.play();
}


// PREVIOUS
function prevSong(){
    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    audioPlayer.src = songs[currentSong];
    audioPlayer.play();
}
