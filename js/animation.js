/* ==========================================================
   SCROLL REVEAL
========================================================== */

const revealElements =
    document.querySelectorAll(
        ".skill-card, .project-card, .contact-card, .about-terminal"
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

});


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


/* ==========================================================
   MOUSE GLOW
========================================================== */

document.addEventListener(
    "mousemove",
    event => {

        const x =
            event.clientX;

        const y =
            event.clientY;


        document.documentElement.style.setProperty(
            "--mouse-x",
            `${x}px`
        );


        document.documentElement.style.setProperty(
            "--mouse-y",
            `${y}px`
        );

    }
);