// ALL SCREENS

const screens = {
    intro: document.getElementById("introScreen"),
    name: document.getElementById("nameScreen"),
    welcome: document.getElementById("welcomeScreen"),
    meditation: document.getElementById("meditationScreen"),
    finish: document.getElementById("finishScreen")
};


// CHANGE SCREENS

function showScreen(screenName) {

    Object.values(screens).forEach(screen => {
        screen.classList.remove("active");
    });

    screens[screenName].classList.add("active");
}


// INTRO SCREEN

const introBubble = document.getElementById("introBubble");

const meetButton = document.getElementById("meetButton");

const nameForm = document.getElementById("nameForm");

const visitorNameInput = document.getElementById("visitorName");

const personalGreeting =
    document.getElementById("personalGreeting");


// Show Abitha's message after her entrance

window.setTimeout(() => {

    introBubble.classList.remove("hidden");

}, 2600);


// Go to name screen

meetButton.addEventListener("click", () => {

    showScreen("name");

    visitorNameInput.focus();

});


// GET VISITOR NAME

let visitorName = "";

nameForm.addEventListener("submit", (event) => {

    event.preventDefault();

    visitorName = visitorNameInput.value.trim();

    if (!visitorName) {
        visitorNameInput.focus();
        return;
    }

    personalGreeting.textContent =
        `I've been waiting to interact with you, ${visitorName}!😭❤️ `;

    showScreen("welcome");

});


// ABITHA WELCOMES THE VISITOR

document.getElementById("beginButton")
.addEventListener("click", () => {

    showScreen("meditation");

    updateTimerDisplay();

});


// MEDITATION ELEMENTS

const durationSelect =
    document.getElementById("durationSelect");

const timerDisplay =
    document.getElementById("timer");

const breathInstruction =
    document.getElementById("breathInstruction");

const breathHint =
    document.getElementById("breathHint");

const breathingMascot =
    document.getElementById("breathingMascot");

const startButton =
    document.getElementById("startButton");

const pauseButton =
    document.getElementById("pauseButton");

const finishMessage =
    document.getElementById("finishMessage");


// TIMER VARIABLES

let totalSeconds = 180;

let remainingSeconds = 180;

let countdown = null;

let breathingTimeout = null;

let breathingPhase = "ready";

let sessionRunning = false;


// UPDATE TIMER

function updateTimerDisplay() {

    const minutes = Math.floor(
        remainingSeconds / 60
    ).toString().padStart(2, "0");

    const seconds = (
        remainingSeconds % 60
    ).toString().padStart(2, "0");

    timerDisplay.textContent =
        `${minutes}:${seconds}`;

}


// BREATHING ANIMATION

function clearBreathingCycle() {

    if (breathingTimeout) {

        clearTimeout(breathingTimeout);

        breathingTimeout = null;

    }

}


function runBreathingCycle() {

    if (!sessionRunning) return;

    breathingPhase =
        breathingPhase === "inhale"
        ? "exhale"
        : "inhale";


    if (breathingPhase === "inhale") {

        breathingMascot.classList.remove("exhale");

        breathingMascot.classList.add("inhale");

        breathInstruction.textContent =
            "Breathe in...";

        breathHint.textContent =
            "Let your little buddy grow with your breath.";

    }

    else {

        breathingMascot.classList.remove("inhale");

        breathingMascot.classList.add("exhale");

        breathInstruction.textContent =
            "Breathe out...";

        breathHint.textContent =
            "Slowly let the air go. No need to rush.";

    }


    breathingTimeout = window.setTimeout(
        runBreathingCycle,
        4000
    );

}


// RESET BREATHING ANIMATION

function resetBreathingAnimation() {

    clearBreathingCycle();

    breathingMascot.classList.remove(
        "inhale",
        "exhale"
    );

    breathInstruction.textContent = "Ready?";

    breathHint.textContent =
        "Mind you, I'm watching...";

    breathingPhase = "ready";

}


// STOP MEDITATION

function stopSession() {

    sessionRunning = false;

    if (countdown) {

        clearInterval(countdown);

        countdown = null;

    }

    clearBreathingCycle();

    pauseButton.disabled = true;

    startButton.disabled = false;

}


// START MEDITATION

function startSession() {

    if (sessionRunning) return;

    if (remainingSeconds <= 0) {

        totalSeconds =
            Number(durationSelect.value) * 60;

        remainingSeconds = totalSeconds;

    }

    sessionRunning = true;

    startButton.disabled = true;

    pauseButton.disabled = false;


    if (breathingPhase === "ready") {

        breathingPhase = "exhale";

        runBreathingCycle();

    }

    else {

        breathingTimeout = window.setTimeout(
            runBreathingCycle,
            100
        );

    }


    countdown = window.setInterval(() => {

        if (!sessionRunning) return;

        remainingSeconds--;

        updateTimerDisplay();


        if (remainingSeconds <= 0) {

            stopSession();

            finishMessage.textContent =
                `Feeling overwhelmed? Come find me.
                 I'll be right here. ♡ `;

            showScreen("finish");

        }

    }, 1000);

}


// START BUTTON

startButton.addEventListener(
    "click",
    startSession
);


// PAUSE BUTTON

pauseButton.addEventListener("click", () => {

    if (!sessionRunning) return;

    stopSession();

    breathInstruction.textContent =
        "Take your time. 💜";

    breathHint.textContent =
        "Press start whenever you're ready to continue.";

});


// CHANGE MEDITATION DURATION

durationSelect.addEventListener("change", () => {

    if (sessionRunning) return;

    totalSeconds =
        Number(durationSelect.value) * 60;

    remainingSeconds = totalSeconds;

    updateTimerDisplay();

    resetBreathingAnimation();

});


// END SESSION BUTTON

document.getElementById("finishButton")
.addEventListener("click", () => {

    stopSession();

    finishMessage.textContent =
        `Feeling overwhelmed? Come find me.
                 I'm here yoo. ♡ `;

    showScreen("finish");

});


// TRY AGAIN BUTTON

document.getElementById("againButton")
.addEventListener("click", () => {

    stopSession();

    totalSeconds =
        Number(durationSelect.value) * 60;

    remainingSeconds = totalSeconds;

    updateTimerDisplay();

    resetBreathingAnimation();

    showScreen("meditation");

});
