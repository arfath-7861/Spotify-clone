let audio = document.getElementById("audio");
let playBtn = document.getElementById("playBtn");
let progressBar = document.getElementById("progressBar");
let volumeBar = document.getElementById("volumeBar");

// Play / Pause
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸ Pause";
    } else {
        audio.pause();
        playBtn.innerText = "▶ Play";
    }
});

// Update Progress Bar
audio.addEventListener("timeupdate", () => {
    let progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
});

// Seek Audio
progressBar.addEventListener("change", () => {
    audio.currentTime = (progressBar.value * audio.duration) / 100;
});

volumeBar.addEventListener("input", () => {
    audio.volume = volumeBar.value / 100;
});