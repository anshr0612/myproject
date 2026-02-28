document.addEventListener("DOMContentLoaded", function () {

  const songs = document.querySelectorAll(".song");

  const files = [
    "music/Tareefan.mp3",
    "music/Wajah Bewajah (From Do Deewane Seher Mein).mp3",
    "music/Samjhawan.mp3",
    "music/Nazare.mp3",
    "music/Kasturi (From Amar Prem Ki Prem Kahani).mp3",
    "music/Thinking of You.mp3",
    "music/Iss Tarah.mp3",
    "music/Khat.mp3",
    "music/O Meri Laila.mp3",
    "music/Dil (feat. Sara Gurpal).mp3",
    "music/Bam Lahiri.mp3",
    "music/Lae Dooba.mp3",
    "music/Shararat (From Dhurandhar).mp3",
    "music/Main Hoon (From Battle Of Galwan).mp3",
    "music/Qubool (From Haq).mp3",
    "music/Parvati Boli Shankar Se.mp3",
    "music/Preet Re - From Dhadak 2.mp3",
    "music/Apna Bana Le.mp3",
    "music/Nazm Nazm.mp3",
    "music/Saiyaara (From Saiyaara).mp3"
  ];

  const images = [
    "images/Tareefan.jfif",
    "images/Wajah Bewajah.jfif",
    "images/Samjhawan.jfif",
    "images/Nazare.jfif",
    "images/Kasturi (From Amar Prem Ki Prem Kahani).jfif",
    "images/Thinking of You.jfif",
    "images/Iss Tarah.jfif",
    "images/Khat.jfif",
    "images/O Meri Laila.jfif",
    "images/Dil.jfif",
    "images/Bam Lahiri.jfif",
    "images/Lae Dooba.jfif",
    "images/Shararat.jfif",
    "images/Main Hoon.jfif",
    "images/Qubool.jfif",
    "images/Parvati Boli Shankar Se.jfif",
    "images/Preet Re.jfif",
    "images/Apna Bana Le.jfif",
    "images/Nazm Nazm.jfif",
    "images/Saiyara.jfif"
  ];

  const audio = new Audio();
  let currentSong = 0;

  const playBtn = document.querySelector(".play");
  const nextBtn = document.querySelector(".fa-caret-right");
  const prevBtn = document.querySelector(".fa-caret-left");
  const progress = document.querySelector('.progress');
  const timeCurr = document.querySelector('.time-current');
  const timeDur = document.querySelector('.time-duration');
  const backdrop = document.querySelector('.song-backdrop');
  const upperImage = document.querySelector('.upper-image-container');
  const volume = document.querySelector('.volume');

  // 🔥 Load Song
  function loadSong(index) {
    audio.src = files[index];
    upperImage.style.backgroundImage = `url(${images[index]})`;
    backdrop.style.backgroundImage = `url(${images[index]})`;

    songs.forEach(s => s.classList.remove("active"));
    songs[index].classList.add("active");
  }

  // 🔥 Play Song
  function playSong() {
    audio.play();
    playBtn.classList.remove("fa-play");
    playBtn.classList.add("fa-pause");
  }

  // 🔥 Pause Song
  function pauseSong() {
    audio.pause();
    playBtn.classList.remove("fa-pause");
    playBtn.classList.add("fa-play");
  }

  // Song Click
  songs.forEach((song, index) => {
    song.addEventListener("click", function () {
      currentSong = index;
      loadSong(currentSong);
      playSong();
    });
  });

  // Play Button
  playBtn.addEventListener("click", function () {
    if (audio.paused) {
      playSong();
    } else {
      pauseSong();
    }
  });

  // Next
  nextBtn.addEventListener("click", function () {
    currentSong = (currentSong + 1) % files.length;
    loadSong(currentSong);
    playSong();
  });

  // Prev
  prevBtn.addEventListener("click", function () {
    currentSong = (currentSong - 1 + files.length) % files.length;
    loadSong(currentSong);
    playSong();
  });

  // Progress Update
  audio.addEventListener("timeupdate", function () {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.value = percent || 0;

    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);
    if (seconds < 10) seconds = "0" + seconds;
    timeCurr.textContent = `${minutes}:${seconds}`;

    let totalMin = Math.floor(audio.duration / 60) || 0;
    let totalSec = Math.floor(audio.duration % 60) || 0;
    if (totalSec < 10) totalSec = "0" + totalSec;
    timeDur.textContent = `${totalMin}:${totalSec}`;
  });

  // Seek
  progress.addEventListener("input", function () {
    audio.currentTime = (progress.value / 100) * audio.duration;
  });

  // Volume
  volume.addEventListener("input", function () {
    audio.volume = volume.value;
  });

  // 🔥 INITIAL SETUP (IMPORTANT FIX)
loadSong(currentSong);   // Load first song
pauseSong();             // Ensure button shows play icon
audio.pause();           // Make sure it doesn't autoplay

});