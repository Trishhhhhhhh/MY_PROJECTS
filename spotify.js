const songs = [
    {
        name: "Anyway",
        file: "songs/Anyway.mp3",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZM1rfOoiZ5wjcIfOj0FS57Ccl1NX1SgB5WQ&s",
        artist: "Cheema Y"
    },
    {
        name: "No one noticed",
        file: "songs/noOneNoticed.mp3",
        cover: "https://c.saavncdn.com/257/No-One-Noticed-English-2024-20241023234634-500x500.jpg",
        artist: "Marias"
    },
    {
        name: "No Surprises",
        file: "songs/no-surprises.mp3",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3iCJIXyhF2pGwx6CyLWnwIB4wWgcp7kML5w&s",
        artist: "Radiohead"
    },
    {
        name: "Kafka",
        file: "songs/Kafka.mp3",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFu4oEaeuvNzYbPNwzgz6Cp0kOkQqWbcTG3w&s",
        artist: "Amrinder Gill"
    },
    {
        name: "Tutor",
        file: "songs/Tutor.mp3",
        cover: "https://i.scdn.co/image/ab67616d0000b273a7fdc721f4ac2c0415593273",
        artist: "Cheema Y"
    },
    {
        name: "Dekha Hi Nahi",
        file: "songs/dekhahinahi.mp3",
        cover: "https://i.scdn.co/image/ab67616d0000b273078280c8ff629d58b0d98483",
        artist: "Osho Jain"
    },
    {
        name: "Superman",
        file: "songs/superman.mp3",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvSJUDwU9c3Fw3jvKWEWDauqXbKEm-LSeIYQ&s",
        artist: "Eminem"
    },
    {
        name: "Tujhe Dariya Dili di Kasam",
        file: "songs/tujhko.mp3",
        cover: "https://i.scdn.co/image/ab67616d0000b273fee0927a151dca3c7ee03a3f",
        artist: "Jagjit Singh"
    },
    {
        name: "DXB",
        file: "songs/DXB.mp3",
        cover: "https://i.scdn.co/image/ab67616d0000b273a7fdc721f4ac2c0415593273",
        artist: "Cheema Y"
    },
    {
        name: "Real Man",
        file: "songs/realman.mp3",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVC79zL3pjg8KdGqFngdf30CU7p_80Nv2M7A&s",
        artist: "Beabadoobee"
    },
    {
        name: "Real Man",
        file: "songs/realman.mp3",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVC79zL3pjg8KdGqFngdf30CU7p_80Nv2M7A&s",
        artist: "Beabadoobee"
    },

];



let currentSongIndex = 0;

const audio = new Audio();
const cardContainer = document.querySelector(".card-cont");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const previousBtn = document.getElementById("previous");

const songinfo = document.querySelector(".song-info");
const songtime = document.querySelector(".song-time");

const seekbar = document.querySelector(".seekbar");
const circle = document.querySelector(".circle");




audio.src = songs[currentSongIndex].file;
audio.volume = 1;



songs.forEach((song, index) => {

    const cardBg = document.createElement("div");
    cardBg.classList.add("card-bg", "cp");

    cardBg.innerHTML = `
        <div class="card">
            <img src="${song.cover}" alt="IMG">
            <p class="card-text">${song.name}</p>
            <p class="card-n-text">${song.artist}</p>
        </div>
    `;

    cardBg.addEventListener("click", () => {
        playSong(index);
    });

    cardContainer.appendChild(cardBg);
});



function playSong(index) {
    currentSongIndex = index;
    audio.src = songs[currentSongIndex].file;
    audio.play();

    playBtn.children[0].innerHTML = `<img src="svg/pause.svg" alt="img">`;

    updateSongInfo();
    highlightActiveCard();
}



playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playBtn.children[0].innerHTML = `<img src="svg/pause.svg" alt="img">`;
    } else {
        audio.pause();
        playBtn.children[0].innerHTML = `<img src="svg/play.svg" alt="img">`;
    }
});



nextBtn.addEventListener("click", () => {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) currentSongIndex = 0;
    playSong(currentSongIndex);
});



previousBtn.addEventListener("click", () => {
    currentSongIndex--;
    if (currentSongIndex < 0) currentSongIndex = songs.length - 1;
    playSong(currentSongIndex);
});



audio.addEventListener("ended", () => {
    nextBtn.click();
});



function updateSongInfo() {
    songinfo.innerHTML = `
        <p class="song-name">${songs[currentSongIndex].name}</p>
        <p class="artist-name">${songs[currentSongIndex].artist}</p>
    `;
}

updateSongInfo();



function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";

    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);

    if (secs < 10) secs = "0" + secs;

    return `${mins}:${secs}`;
}


audio.addEventListener("timeupdate", () => {


    songtime.innerHTML = `
        ${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}
    `;


    const progressPercent = (audio.currentTime / audio.duration) * 100;
    circle.style.left = progressPercent + "%";
    // circle.style.transform = `translateX(${progressPercent}%)`;
});



seekbar.addEventListener("click", (e) => {

    const rect = seekbar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    const percent = clickX / width;
    audio.currentTime = percent * audio.duration;
});

const volumeSlider = document.querySelector(".volume-slider");

if (volumeSlider) {
    volumeSlider.addEventListener("input", () => {
        audio.volume = volumeSlider.value;
    });
}



function highlightActiveCard() {

    document.querySelectorAll(".card-bg").forEach(card => {
        card.classList.remove("active-card");
    });

    document.querySelectorAll(".card-bg")[currentSongIndex]
        .classList.add("active-card");
}

highlightActiveCard();





const sCircle = document.querySelector(".onSelectc");

let dragging = false;

sCircle.addEventListener("mousedown", () => {
    dragging = true;
});

document.addEventListener("mouseup", () => {
    dragging = false;
});

document.addEventListener("mousemove", (e) => {
    if (!dragging) return;

    const rect = seekbar.getBoundingClientRect();
    let x = e.clientX - rect.left;

    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    sCircle.style.left = x + "px";
});






const input = document.querySelector("#searcht");

input.addEventListener("click", () => {
    alert("User access denied, Log in to continue")
});


const home = document.querySelector("#home");

home.addEventListener("click", function () {
    window.location.href = "https://www.gorecenter.com/brutal-execution-of-a-man-from-rival-cartel/";
});


const spo = document.querySelector("#logo");

spo.addEventListener("click", function () {
    window.location.href = "https://www.gorecenter.com/cartel-member-butchered-alive-by-his-rivals/";
});


