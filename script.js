const countdown = () => {
    const releaseDate = new Date('September 9, 2025 00:00:00').getTime();
    const now = new Date().getTime();
    const distance = releaseDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
    document.getElementById('seconds').innerText = seconds;

    if (distance < 0) {
        clearInterval(interval);
        document.getElementById('countdown').style.display = 'none';
        document.getElementById('release-message').innerText = '2XKO is officially released!';
    }
};

const videoPlaylist = [
    'ssvid.net---2XKO-SONICFOX-Ekko-vs-Devs-Ahri_1080pFHR.mp4',
    'ssvid.net---2XKO-SONICFOX-vs-Devs-Yohosie-High_v720P.mp4',
    'videoplayback (1).mp4'
];

let currentVideoIndex = 0;
const videoElement = document.getElementById('background-video');

const playNextVideo = () => {
    if (videoPlaylist.length === 0) return;

    currentVideoIndex = (currentVideoIndex + 1) % videoPlaylist.length;
    videoElement.src = videoPlaylist[currentVideoIndex];
    videoElement.load();
    videoElement.play().catch(error => console.error("Video autoplay failed:", error));
};

videoElement.addEventListener('ended', playNextVideo);

// Initial video load
if (videoPlaylist.length > 0) {
    videoElement.src = videoPlaylist[currentVideoIndex];
    videoElement.load();
    videoElement.play().catch(error => console.error("Initial video autoplay failed:", error));
}

const interval = setInterval(countdown, 1000);
countdown();
