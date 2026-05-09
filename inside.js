window.addEventListener("load", () => {
    document.querySelector(".movie-list")
        .classList.add("show");
});
const video = document.getElementById("banner-video");

video.addEventListener("ended", () => {
    video.currentTime = 0;
    video.play();
});