// ==============================
// SONG LIST
// ==============================

const songs = [
{
    title: "Believer",
    artist: "Imagine Dragons",
    src: "music/song1.mpeg",
    cover: "images/cover1.jpeg"
},
{
    title: "Pasoori",
    artist: "Ali Sethi",
    src: "music/song2.mpeg",
    cover: "images/cover2.jpeg"
},
{
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    src: "music/song3.mpeg",
    cover: "images/cover3.jpeg"
},
{
    title: "Gehra Hua",
    artist: "Arijit Singh",
    src: "music/song4.mpeg",
    cover: "images/cover4.jpeg"
},
{
    title: "Saiyaarar",
    artist: "vishal Mishra",
    src: "music/song5.mpeg",
    cover: "images/cover5.jpeg"
}
];

// ==============================
// SELECT ELEMENTS
// ==============================

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const playlist = document.querySelectorAll("#playlist li");

// ==============================
// VARIABLES
// ==============================

let songIndex = 0;
let isPlaying = false;

// ==============================
// LOAD SONG
// ==============================

function loadSong(index){

    title.innerText = songs[index].title;

    artist.innerText = songs[index].artist;

    cover.src = songs[index].cover;

    audio.src = songs[index].src;

    updatePlaylist(index);

}

// Load first song
loadSong(songIndex);

// ==============================
// PLAY SONG
// ==============================

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

    document.body.classList.add("playing");

}

// ==============================
// PAUSE SONG
// ==============================

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

    document.body.classList.remove("playing");

}

// ==============================
// PLAY BUTTON
// ==============================

playBtn.addEventListener("click", ()=>{

    if(isPlaying){
        pauseSong();
    }
    else{
        playSong();
    }

});

// ==============================
// PREVIOUS SONG
// ==============================

prevBtn.addEventListener("click", ()=>{

    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);

    playSong();

});

// ==============================
// NEXT SONG
// ==============================

nextBtn.addEventListener("click", ()=>{

    songIndex++;

    if(songIndex >= songs.length){
        songIndex = 0;
    }

    loadSong(songIndex);

    playSong();

});

// ==============================
// UPDATE PROGRESS BAR
// ==============================

audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        const progressPercent =
            (audio.currentTime / audio.duration) * 100;

        progress.value = progressPercent;

        currentTime.innerText = formatTime(audio.currentTime);

        duration.innerText = formatTime(audio.duration);
    }

});

// ==============================
// SEEK SONG
// ==============================

progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});

// ==============================
// VOLUME CONTROL
// ==============================

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

// Set default volume
audio.volume = volume.value;

// ==============================
// FORMAT TIME
// ==============================

function formatTime(time) {

    if (isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;

}

// ==============================
// AUTOPLAY NEXT SONG
// ==============================

audio.addEventListener("ended", () => {

    songIndex++;

    if (songIndex >= songs.length) {

        songIndex = 0;

    }

    loadSong(songIndex);

    playSong();

});

// ==============================
// PLAYLIST CLICK
// ==============================

playlist.forEach((item, index) => {

    item.addEventListener("click", () => {

        songIndex = index;

        loadSong(songIndex);

        playSong();

    });

});

// ==============================
// ACTIVE PLAYLIST
// ==============================

function updatePlaylist(index) {

    playlist.forEach((item) => {

        item.classList.remove("active-song");

    });

    playlist[index].classList.add("active-song");

}

// ==============================
// LOAD SONG METADATA
// ==============================

audio.addEventListener("loadedmetadata", () => {

    duration.innerText = formatTime(audio.duration);

});

// ==============================
// KEYBOARD SHORTCUTS
// Space = Play/Pause
// Right = Next
// Left = Previous
// ==============================

document.addEventListener("keydown", (e) => {

    if (e.code === "Space") {

        e.preventDefault();

        if (isPlaying) {

            pauseSong();

        } else {

            playSong();

        }

    }

    if (e.code === "ArrowRight") {

        nextBtn.click();

    }

    if (e.code === "ArrowLeft") {

        prevBtn.click();

    }

});

// ==============================
// DOUBLE CLICK COVER
// Restart Song
// ==============================

cover.addEventListener("dblclick", () => {

    audio.currentTime = 0;

    playSong();

});

// ==============================
// INITIAL PLAYLIST STATE
// ==============================

updatePlaylist(songIndex);

// ==============================
// END OF FILE
// ==============================