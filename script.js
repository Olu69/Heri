/* =====================================
   HERI COUTURE — PAGE LOAD REVEAL
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Pause decorative animations until reveal finishes
    document.body.classList.add("animations-paused");


    /* =====================================
       SEQUENTIAL PAGE REVEAL
    ===================================== */

    const revealItems = [
        ".season-label",
        ".brand",
        ".flyer-heading",
        ".model-area",
        ".price-section",
        ".order-section",
        ".contact-section"
    ];

    const elements = revealItems
        .map(selector => document.querySelector(selector))
        .filter(Boolean);

    let allRevealed = false;
    let orderIsVisible = false;
    let typingStarted = false;

    // Hide sections initially
    elements.forEach(element => {
        element.style.opacity = "0";
    });


    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    async function revealPage() {

        for (const element of elements) {

            element.animate(
                [
                    { opacity: 0 },
                    { opacity: 1 }
                ],
                {
                    duration: 1200,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );

            await wait(450);
        }

        // Wait for the final reveal
        await wait(1200);

        allRevealed = true;

        // Release decorative animations
        document.body.classList.remove("animations-paused");

        startTypingIfReady();
    }

    revealPage();


    /* =====================================
       HOW TO ORDER — SEQUENTIAL TYPING
    ===================================== */

    const orderSection = document.querySelector(".order-section");
    const heading = orderSection?.querySelector("h3");
    const steps = orderSection?.querySelectorAll(".order-steps li");

    if (!heading || !steps) return;

    const headingText = heading.textContent.trim();

    const stepData = Array.from(steps).map(step => {

        const paragraph = step.querySelector("p");

        return {
            step,
            paragraph,
            text: paragraph.textContent.trim().replace(/\s+/g, " ")
        };

    });


    // Hide typing text initially
    heading.textContent = "";

    stepData.forEach(item => {
        item.paragraph.textContent = "";
        item.step.style.opacity = "0";
    });


    /* =====================================
       TYPING FUNCTION
    ===================================== */

    async function typeText(element, text, speed) {

        element.textContent = "";

        for (let i = 0; i < text.length; i++) {

            element.textContent += text[i];

            await wait(speed);
        }

    }


    /* =====================================
       TYPING ANIMATION SEQUENCE
    ===================================== */

    async function playTypingSequence() {

        while (true) {

            // Type heading
            await typeText(heading, headingText, 100);

            await wait(1000);


            // Type each step
            for (const item of stepData) {

                item.step.style.opacity = "1";

                await typeText(
                    item.paragraph,
                    item.text,
                    45
                );

                await wait(600);
            }


            // Keep everything visible
            await wait(4000);


            // Fade and blur together
            const fadeElements = [
                heading,
                ...stepData.map(item => item.step)
            ];

            const fadeAnimations = fadeElements.map(element =>

                element.animate(
                    [
                        {
                            opacity: 1,
                            filter: "blur(0px)"
                        },
                        {
                            opacity: 0,
                            filter: "blur(5px)"
                        }
                    ],
                    {
                        duration: 900,
                        easing: "ease-in-out",
                        fill: "forwards"
                    }
                )

            );


            await wait(900);


            // Clear text
            heading.textContent = "";

            stepData.forEach(item => {
                item.paragraph.textContent = "";
            });


            // Reset animations
            fadeAnimations.forEach(animation => {
                animation.cancel();
            });

            heading.style.opacity = "1";
            heading.style.filter = "none";

            stepData.forEach(item => {

                item.step.style.opacity = "0";
                item.step.style.filter = "none";

            });


            await wait(1000);
        }

    }


    /* =====================================
       START TYPING AFTER REVEAL
    ===================================== */

    function startTypingIfReady() {

        if (
            allRevealed &&
            orderIsVisible &&
            !typingStarted
        ) {

            typingStarted = true;

            playTypingSequence();
        }

    }


    const orderObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            orderIsVisible = entry.isIntersecting;

            startTypingIfReady();

        });

    }, {
        threshold: 0.4
    });

    orderObserver.observe(orderSection);

});