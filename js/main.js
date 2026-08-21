/* ==========================================================
   B_RLXX.EXE
   MAIN SYSTEM
========================================================== */


/* ==========================================================
   ELEMENTS
========================================================== */

const bootScreen =
    document.getElementById("boot-screen");

const mainContent =
    document.getElementById("main-content");

const enterButton =
    document.getElementById("enter-system");

const loadingProgress =
    document.querySelector(".loading-progress");

const loadingPercent =
    document.getElementById("loading-percent");

const bootLines =
    document.querySelectorAll(".boot-line");


/* ==========================================================
   RANDOM CHARACTERS
========================================================== */

const decodeCharacters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>";


function randomCharacter() {

    return decodeCharacters[
        Math.floor(
            Math.random() *
            decodeCharacters.length
        )
    ];

}


/* ==========================================================
   WAIT
========================================================== */

function wait(ms) {

    return new Promise(
        resolve => setTimeout(resolve, ms)
    );

}


/* ==========================================================
   DECODE TEXT
========================================================== */

async function decodeText(element) {

    const originalText =
        element.dataset.text;

    let currentText = "";

    element.classList.add(
        "decode-glitch"
    );


    for (
        let i = 0;
        i < originalText.length;
        i++
    ) {

        const character =
            originalText[i];


        if (character === " ") {

            currentText += " ";

        } else {

            currentText +=
                randomCharacter();

        }


        element.textContent =
            currentText;


        await wait(35);

    }


    element.textContent =
        originalText;


    element.classList.remove(
        "decode-glitch"
    );

}


/* ==========================================================
   BOOT SEQUENCE
========================================================== */

async function bootSequence() {

    for (const line of bootLines) {

        line.classList.add("active");


        const text =
            line.querySelector(
                ".decode-text"
            );


        if (text) {

            await decodeText(text);

        }


        await wait(350);

    }


    await wait(500);

}


/* ==========================================================
   LOADING BAR
========================================================== */

async function loadingSequence() {

    for (
        let percent = 0;
        percent <= 100;
        percent++
    ) {

        loadingProgress.style.width =
            `${percent}%`;

        loadingPercent.textContent =
            percent;


        let delay = 20;


        if (percent < 20) {

            delay = 35;

        }


        if (percent > 85) {

            delay = 45;

        }


        await wait(delay);

    }

}


/* ==========================================================
   START BOOT
========================================================== */

async function initializeBoot() {

    await bootSequence();

    await loadingSequence();

}


initializeBoot();


/* ==========================================================
   ENTER SYSTEM
========================================================== */

function startSystem() {

    if (!bootScreen ||
        !mainContent) {

        return;

    }


    bootScreen.classList.add(
        "hide"
    );


    setTimeout(() => {

        bootScreen.style.display =
            "none";

        mainContent.classList.remove(
            "hidden"
        );

        initializePortfolio();

    }, 800);

}


if (enterButton) {

    enterButton.addEventListener(
        "click",
        startSystem
    );

}


/* ==========================================================
   PORTFOLIO INITIALIZATION
========================================================== */

function initializePortfolio() {

    console.log(
        "%c B_Rlxx.exe ",
        "background:#030305;color:#a855f7;font-size:20px;font-weight:bold;"
    );

    console.log(
        "%c SYSTEM ONLINE ",
        "color:#00ff88;font-weight:bold;"
    );

}


/* ==========================================================
   NAVBAR
========================================================== */

const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );


navLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            const navbar =
                document.querySelector(
                    ".navbar-collapse"
                );


            if (
                navbar &&
                navbar.classList.contains(
                    "show"
                )
            ) {

                const button =
                    document.querySelector(
                        ".navbar-toggler"
                    );

                if (button) {
                    button.click();
                }

            }

        }
    );

});