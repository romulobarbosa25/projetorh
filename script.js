const video = document.getElementById("videoPlayer");
const btn = document.getElementById("fullscreenBtn");

// Alternar fullscreen
btn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        video.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});
