const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const volumeControl = document.getElementById("volume");

// Songs
const songs = [
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b2737c6f3fffc3d8db8d8f4b7f12"
  },
  {
    title: "Believer",
    artist: "Imagine Dragons",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b273ecf56f6a8f9a2fdbb4f6a02b"
  },
  {
    title: "Senorita",
    artist: "Shawn Mendes & Camila Cabello",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b273b4d8a7a9d1fdbf3dfc1c5e2b"
  }
];

let songIndex = 0;

// Load Song
function loadSong(song) {
  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
}

// Initial Load
loadSong(songs[songIndex]);

// Play / Pause
function playSong() {
  playBtn.classList.replace("fa-play", "fa-pause");
  audio.play();
}
function pauseSong() {
  playBtn.classList.replace("fa-pause", "fa-play");
  audio.pause();
}
playBtn.addEventListener("click", () => {
  if (audio.paused) playSong();
  else pauseSong();
});

// Next / Prev
nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});
prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

// Progress Bar
audio.addEventListener("timeupdate", () => {
  const { duration, currentTime } = audio;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;
});
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Volume
volumeControl.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});
