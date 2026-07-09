const image = document.getElementById('cover'),
title = document.getElementById('music-title'),
artist = document.getElementById('music-artist'),
currentTimeEl = document.getElementById('current-time'),
durationEl = document.getElementById('duration'),
progress = document.getElementById('progress'),
playerProgress = document.getElementById('player-progress'),
prevBtn = document.getElementById('prev'),
nextBtn = document.getElementById('next'),
playBtn = document.getElementById('play'),
background = document.getElementById('bg-img');

const music = new Audio ();

const songs = [
    {
        path: 'assets/track1.mp3',
        displayName: 'BLOCKKIDS',
        cover: 'assets/cover1.png',
        artist: 'THIZZY52',

    },
    {
        path: 'assets/track2.mp3',
        displayName: 'BALOTELLI',
        cover: 'assets/cover2.png',
        artist: 'THIZZY52',

    },
    {
        path: 'assets/track3.mp3',
        displayName: 'Doué',
        cover: 'assets/cover3.png',
        artist: 'Sosa La M',

    },

];

let musicIndex = 0;
let isPlaying = false;
function togglePlay(){
    if(isPlaying){
        pauseMusic();
    }else{
        playMusic();
    }
}

function playMusic(){
    isPlaying = true;
   //Change play button icon
    playBtn.classList.replace('fa-play', 'fa-pause');
    //Set button hover title
    playBtn.setAttribute('title', 'Pause');
    music.play();
}

function pauseMusic(){
    isPlaying = false;
   //Change pause button icon
    playBtn.classList.replace('fa-pause', 'fa-play');
    //Set button hover title
    playBtn.setAttribute('title', 'Play');
    music.pause();
}

function loadSong(song){
    title.textContent = song.displayName;
    artist.textContent = song.artist;
    music.src = song.path;
    image.src = song.cover;
    background.src = song.cover;
}   

function changeSong(direction){
    musicIndex = (musicIndex + direction + songs.length) % songs.length;
    loadSong(songs[musicIndex]);
    playMusic();
}

function updateProgressBar(e){
    const {duration, currentTime} = music;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

const formatTime = (time) => String(Math.floor(time)).padStart(2, '0');
durationEl.textContent = `${formatTime(duration / 60)}:${formatTime(duration % 60)}`;
currentTimeEl.textContent = `${formatTime(currentTime / 60)}:${formatTime(currentTime % 60)}`;
}

function setProgressBar(e){
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const {duration} = music;
    music.currentTime = (clickX / width) * duration;
}

playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', () => changeSong(-1));
nextBtn.addEventListener('click', () => changeSong(1));
music.addEventListener('timeupdate', updateProgressBar);
playerProgress.addEventListener('click', setProgressBar);
music.addEventListener('ended', () => changeSong(1));

loadSong(songs[musicIndex]);