console.log("Welcome to Spotify");

// Variables (Audio setup + buttons + UI elements)
let songIndex = 0;
let audioElement = new Audio('song/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myprogressBar = document.getElementById('myprogressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let previous = document.getElementById('previous'); // ← Previous button
let next = document.getElementById('next');         // ← Next button

// Songs list (array)
let songs = [
    {songName: "Raaj Karega Maalik", filePath: "song/1.mp3", coverPath: "img/cover1.webp"},
    {songName: "Teri Galiyon Mein", filePath: "song/2.mp3", coverPath: "img/cover2.webp"},
    {songName: "Nachdi", filePath: "song/3.mp3", coverPath: "img/cover3.webp"},
    {songName: "Aa Gale Lag Jaa", filePath: "song/4.mp3", coverPath: "img/cover4.webp"},
    {songName: "Maa", filePath: "song/5.mp3", coverPath: "img/cover5.webp"},
    {songName: "Maahi Mereya", filePath: "song/6.mp3", coverPath: "img/cover6.webp"},
    {songName: "Laagi Lagan Shankara", filePath: "song/7.mp3", coverPath: "img/cover7.webp"},
    {songName: "Bas Ek Dhadak", filePath: "song/8.mp3", coverPath: "img/cover8.webp"},
    {songName: "Jaan Meri Lele", filePath: "song/9.mp3", coverPath: "img/cover9.webp"},
    {songName: "Meri Jaan", filePath: "song/10.mp3", coverPath: "img/cover10.webp"},
    {songName: "Gal Asla Chakan Tak", filePath: "song/11.mp3", coverPath: "img/cover11.webp"},
];

// Song UI update
songItems.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('SongName')[0].innerText = songs[i].songName;
});

// Master Play/Pause button
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
});

// Seekbar progress update
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myprogressBar.value = progress;
});

// Seekbar seek manually
myprogressBar.addEventListener('change', () => {
    audioElement.currentTime = (myprogressBar.value * audioElement.duration) / 100;
});

// Make all songs pause icon reset
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
};

// Song play from list
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element, index) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
        songIndex = index;

        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();

        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;

        // Optional: Change song name in footer
        document.querySelector('.songInfo').innerText = songs[songIndex].songName;
    });
});

// Previous Button
previous.addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = songs.length - 1; // last song
    } else {
        songIndex -= 1;
    }

    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;

    document.querySelector('.songInfo').innerText = songs[songIndex].songName;

    makeAllPlays();
    document.getElementsByClassName('songItemPlay')[songIndex].classList.remove('fa-circle-play');
    document.getElementsByClassName('songItemPlay')[songIndex].classList.add('fa-circle-pause');
});

//  Next Button
next.addEventListener('click', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0; // back to first
    } else {
        songIndex += 1;
    }

    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;

    document.querySelector('.songInfo').innerText = songs[songIndex].songName;

    makeAllPlays();
    document.getElementsByClassName('songItemPlay')[songIndex].classList.remove('fa-circle-play');
    document.getElementsByClassName('songItemPlay')[songIndex].classList.add('fa-circle-pause');
});
