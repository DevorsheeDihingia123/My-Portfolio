// Get all audio players on the page
const audios = document.querySelectorAll("audio");

// Add a listener to every player
audios.forEach((audio) => {
    audio.addEventListener("play", function () {
        // When this one plays, pause all others
        audios.forEach((otherAudio) => {
            if (otherAudio !== audio) {
                otherAudio.pause();
            }
        });
    });
});
