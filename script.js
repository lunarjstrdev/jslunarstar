const passwordScreen = document.getElementById("passwordScreen");
const passwordCard = document.getElementById("passwordCard");
const passwordDots = document.querySelectorAll(".password-dot");
const passwordError = document.getElementById("passwordError");
const passwordPicture = document.getElementById("passwordPicture");

const SECRET_PASSWORD = "0930";

let enteredPassword = "";
let passwordCheckTimer = null;
let passwordLocked = false;


function changePasswordPicture(image, description) {

    passwordPicture.src = image;
    passwordPicture.alt = description;
    passwordPicture.classList.remove("show");

    void passwordPicture.offsetWidth;

    passwordPicture.classList.add("show");

}



function hidePasswordPicture() {

    passwordPicture.classList.remove("show");

}


function updatePasswordDots() {

    passwordDots.forEach((dot, index) => {

        dot.classList.toggle(
            "filled",
            index < enteredPassword.length
        );

        dot.classList.remove("wrong", "correct");

    });

}


function pressNumber(number) {

    if (passwordLocked) return;

    if (enteredPassword.length >= 4) return;

    clearTimeout(passwordCheckTimer);

    if (enteredPassword.length === 0) {
        hidePasswordPicture();
    }

    enteredPassword += number;

    passwordError.textContent = "";

    updatePasswordDots();

    if (enteredPassword.length === 4) {

        passwordCheckTimer = setTimeout(checkPassword, 250);

    }

}


function deleteNumber() {

    if (passwordLocked) return;

    clearTimeout(passwordCheckTimer);

    enteredPassword = enteredPassword.slice(0, -1);

    passwordError.textContent = "";

    updatePasswordDots();

}


function checkPassword() {

    if (passwordLocked) return;

    if (enteredPassword.length !== 4) return;

    if (enteredPassword === SECRET_PASSWORD) {

        passwordLocked = true;

        changePasswordPicture(
            "correct.webp",
            "Happy picture because the password is correct"
        );

        passwordError.textContent = "YAYYY! You remembered! ♡";

        passwordDots.forEach(dot => {
            dot.classList.add("correct");
        });

        setTimeout(() => {

            passwordScreen.classList.add("hidden");

            setTimeout(() => {

                passwordScreen.style.display = "none";

                opening.classList.remove("hidden");

            }, 500);

        }, 900);

    } else {

        changePasswordPicture(
            "wrong.webp",
            "Wrong password reaction picture"
        );

        passwordError.textContent =
            "Oopsie! Wrong password. Try again! 🐱💗";

        passwordCard.classList.remove("shake");

        void passwordCard.offsetWidth;

        passwordCard.classList.add("shake");

        passwordDots.forEach(dot => {
            dot.classList.add("wrong");
        });

        setTimeout(() => {

            enteredPassword = "";

            updatePasswordDots();

            passwordDots.forEach(dot => {
                dot.classList.remove("wrong");
            });

            passwordCard.classList.remove("shake");

        }, 650);

    }

}

const opening = document.getElementById("opening");
const main = document.getElementById("main");

const noChoice = document.getElementById("noChoice");

const yesSticker = document.getElementById("yesSticker");
const noSticker = document.getElementById("noSticker");

const response = document.getElementById("response");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let noCount = 0;
let isOpen = false;
let hasAnswered = false;


function sayNo() {

    if (hasAnswered) return;

    noCount++;

    noSticker.classList.add("show");

    const moveX = (Math.random() * 50) - 25;
    const moveY = (Math.random() * 20) - 10;

    noChoice.style.transform =
        `translate(${moveX}px, ${moveY}px)`;

    const reactions = [
        "Are you sure? 👽",
        "Really sure?? 🐱",
        "Think about it again!",
        "My alien is disappointed... 👽",
        "One more chance? 💗",
        "Pretty please? 🥹",
        "Are you really really sure? 💌",
        "LIKE REALLY REALLY REALLY REALLY SURE?",
        "Waitttt, dont break mah hart",
        "Even the stars are saying yes💫",
        "The moon told me to try again!🌙",
        "Error 404: Your YES not found zipzipzipzip"
    ];

    response.textContent =
        reactions[Math.min(noCount - 1, reactions.length - 1)];

}


function sayYes() {

    if (hasAnswered) return;

    hasAnswered = true;

    yesSticker.classList.add("show");

    setTimeout(() => {

        opening.classList.add("hidden");

        setTimeout(() => {

            opening.style.display = "none";

            main.classList.remove("hidden");

            music.play().then(() => {

                musicBtn.textContent = "♫ MUSIC: ON";

            }).catch(() => {

                musicBtn.textContent = "♫ MUSIC: OFF";

            });

        }, 500);

    }, 750);

}


function toggleMusic() {

    if (music.paused) {

        music.play().then(() => {

            musicBtn.textContent = "♫ MUSIC: ON";

        }).catch(() => {

            musicBtn.textContent = "♫ MUSIC: OFF";

        });

    } else {

        music.pause();

        musicBtn.textContent = "♫ MUSIC: OFF";

    }

}


function openLetter() {

    if (isOpen) return;

    isOpen = true;

    const envelope = document.getElementById("envelope");

    const instruction = document.getElementById("instruction");

    envelope.classList.add("open");

    instruction.textContent =
        "♡ just for you ♡";

}
