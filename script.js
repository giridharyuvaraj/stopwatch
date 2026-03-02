// script.js
let startTime, elapsedTime = 0, timerInterval;
const display = document.querySelector('.display');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

function timeToString(time) {
    let diffInMin = time / 60000;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");

    return `${formattedMM}:${formattedSS}:${formattedMS}`;
}

function print(txt) {
    display.innerHTML = txt;
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        print(timeToString(elapsedTime));
    }, 10);
    showButton("PAUSE");
}

function pause() {
    clearInterval(timerInterval);
    showButton("START");
}

function reset() {
    clearInterval(timerInterval);
    print("00:00:00");
    elapsedTime = 0;
    lapsList.innerHTML = "";
    showButton("START");
    lapBtn.disabled = true;
}

function lap() {
    let li = document.createElement("li");
    li.classList.add("lap-item");
    li.innerHTML = `<span>Lap ${lapsList.childElementCount + 1}</span> <span>${timeToString(elapsedTime)}</span>`;
    lapsList.prepend(li);
}

// UI Toggle Logic
function showButton(buttonKey) {
    if (buttonKey === "PAUSE") {
        startPauseBtn.innerHTML = "Pause";
        startPauseBtn.className = "btn pause";
        lapBtn.disabled = false;
    } else {
        startPauseBtn.innerHTML = "Start";
        startPauseBtn.className = "btn start";
    }
}

// Event Listeners
startPauseBtn.addEventListener("click", () => {
    if (startPauseBtn.innerHTML === "Start") {
        start();
    } else {
        pause();
    }
});

document.getElementById('restartBtn').addEventListener("click", reset);
lapBtn.addEventListener("click", lap);