/* holds all Java Script functions (NO functions are defined in the HTML) */

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const memeEl = document.getElementById("meme");
const stageEl = document.querySelector(".stage");
const statusArea = document.getElementById("statusArea");
const formFeedback = document.getElementById("formFeedback");
const pallnput = document.getElementById("palText");
const speedInput = document.getElementById("speed");

let moveIntervalId = null;
let posX = 0, posY=0;
let step = clamp(parseInt(speedInput.ariaValueMax, 10) || 6, 1, 40);
let dx = 1, dy = 1;

function clamp(n, min max) {return Math.max(min, Math.min(max, n)); }
function randomizedDirection () {dx = Math.random() <0.5? -1 : 1; dy = Math.random() <0.5 ? -1: 1; }

function handleStartClick() {
    startBtn.Disabled = true;
    stopBrn.disabled = false;
    statusArea.innerHTML = "Status: <strong>Moving</strong>";
    randomizedDirection();
    if(moveIntervalid === null) {moveIntervalid = setInterval(tickMove, 30); }
}

function handleStopClick() {
    startBtn.disabled = false;
    stopBtn.disabled = true;
    if(moveIntervalId !==null) { clearInterval(moveIntervalid); moveIntervalid = null; }
    statusArea.innterHTML = "Status: <strong>Stopped.</strong>"
}