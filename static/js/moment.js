const video = document.getElementById("momentVideo");
const finalPopup = document.getElementById("finalPopup");

video.addEventListener("ended", () => {
    finalPopup.style.display = "flex";
});