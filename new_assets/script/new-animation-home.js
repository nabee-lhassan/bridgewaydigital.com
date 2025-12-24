// raja Animation

// animations code on home page banners for boxes rotation
// document.querySelectorAll("#box1, #box2, #box3").forEach((box) => {
//     box.addEventListener("mouseenter", function () {
//         gsap.to(this, {
//             rotateY: 180,
//             duration: 0.4,
//         });
//     });

//     box.addEventListener("mouseleave", function () {
//         gsap.to(this, {
//             rotateY: 0,
//             duration: 0.4,
//         });
//     });
// });

// // animations code on home page our checklist section marquee
// document.addEventListener("DOMContentLoaded", () => {
//     function setupMarquee(container, direction) {
//         const marquee = container.querySelector(
//             "#marquee_animate_right_to_left > ul, #marquee_animate_left_to_right > ul"
//         );
//         const items = Array.from(marquee.children);
//         const itemWidth = items[0].offsetWidth;
//         const itemCount = items.length;
//         const totalWidth = itemWidth * itemCount;

//         // Duplicate the items four times for seamless scrolling
//         marquee.innerHTML += marquee.innerHTML.repeat(1000); // Duplicate content 100 times in total
//         marquee.style.width = `${totalWidth * 4}px`; // Set width to accommodate duplicated items

//         if (direction === "rightToLeft") {
//             // Ensure the last item starts the animation
//             marquee.style.transform = `translateX(-${totalWidth}px)`;
//         }

//         // Set initial x position for left-to-right or right-to-left scrolling
//         const startX = direction === "leftToRight" ? 0 : -totalWidth;
//         const endX = direction === "leftToRight" ? -totalWidth : totalWidth;

//         // GSAP animation
//         const animation = gsap.to(marquee, {
//             x: endX,
//             duration: 95,
//             ease: "linear",
//             repeat: -1,
//             paused: false,
//         });

//         // Pause and resume animation on hover
//         container.addEventListener("mouseenter", () => {
//             animation.pause(); // Pause animation
//         });

//         container.addEventListener("mouseleave", () => {
//             animation.play(); // Resume animation
//         });
//     }

//     // Initialize marquees
//     document
//         .querySelectorAll("#marquee_animate_left_to_right")
//         .forEach((container) => {
//             setupMarquee(container, "leftToRight");
//         });

//     document
//         .querySelectorAll("#marquee_animate_right_to_left")
//         .forEach((container) => {
//             setupMarquee(container, "rightToLeft");
//         });
// });


// document.addEventListener("DOMContentLoaded", () => {
//     function setupMarquee(container, direction) {
//         const marquee = container.querySelector(
//             "#marquee_animate_right_to_left > ul, #marquee_animate_left_to_right > ul"
//         );

//         // Ensure marquee exists
//         if (!marquee) return;

//         const items = Array.from(marquee.children);
//         const itemWidth = items[0]?.offsetWidth;
//         const itemCount = items.length;

//         // Avoid issues if there are no items
//         if (itemCount === 0 || !itemWidth) return;

//         const totalWidth = itemWidth * itemCount;

//         // Duplicate the items for seamless scrolling
//         marquee.innerHTML += marquee.innerHTML; // Duplicate content once for seamless scrolling
//         marquee.style.width = `${totalWidth * 2}px`; // Set width to accommodate duplicated items

//         // Set initial transform for right-to-left scrolling
//         if (direction === "rightToLeft") {
//             marquee.style.transform = `translateX(-${totalWidth}px)`;
//         }

//         // Set initial x position for left-to-right or right-to-left scrolling
//         const startX = direction === "leftToRight" ? 0 : -totalWidth;
//         const endX = direction === "leftToRight" ? -totalWidth : totalWidth;

//         // GSAP animation
//         const animation = gsap.to(marquee, {
//             x: endX,
//             duration: 95,
//             ease: "linear",
//             repeat: -1,
//             paused: false,
//         });

//         // Pause and resume animation on hover
//         container.addEventListener("mouseenter", () => {
//             animation.pause(); // Pause animation
//         });

//         container.addEventListener("mouseleave", () => {
//             animation.play(); // Resume animation
//         });
//     }

//     // Initialize marquees only if they exist
//     const leftToRightContainers = document.querySelectorAll("#marquee_animate_left_to_right");
//     const rightToLeftContainers = document.querySelectorAll("#marquee_animate_right_to_left");

//     if (leftToRightContainers.length) {
//         leftToRightContainers.forEach((container) => {
//             setupMarquee(container, "leftToRight");
//         });
//     }

//     if (rightToLeftContainers.length) {
//         rightToLeftContainers.forEach((container) => {
//             setupMarquee(container, "rightToLeft");
//         });
//     }
// });

// Function to initialize marquee
function initializeMarquee() {
    function setupMarquee(container, direction) {
        const marquee = container.querySelector(
            "#marquee_animate_right_to_left > ul, #marquee_animate_left_to_right > ul"
        );

        // Ensure marquee exists
        if (!marquee) return;

        const items = Array.from(marquee.children);
        const itemWidth = items[0]?.offsetWidth;
        const itemCount = items.length;

        // Avoid issues if there are no items
        if (itemCount === 0 || !itemWidth) return;

        const totalWidth = itemWidth * itemCount;

        // Duplicate the items for seamless scrolling
        marquee.innerHTML += marquee.innerHTML; // Duplicate content once for seamless scrolling
        marquee.style.width = `${totalWidth * 2}px`; // Set width to accommodate duplicated items

        // Set initial transform for right-to-left scrolling
        if (direction === "rightToLeft") {
            marquee.style.transform = `translateX(-${totalWidth}px)`;
        }

        // Set initial x position for left-to-right or right-to-left scrolling
        const startX = direction === "leftToRight" ? 0 : -totalWidth;
        const endX = direction === "leftToRight" ? -totalWidth : totalWidth;

        // GSAP animation
        const animation = gsap.to(marquee, {
            x: endX,
            duration: 95,
            ease: "linear",
            repeat: -1,
            paused: false,
        });

        // Pause and resume animation on hover
        container.addEventListener("mouseenter", () => {
            animation.pause(); // Pause animation
        });

        container.addEventListener("mouseleave", () => {
            animation.play(); // Resume animation
        });
    }

    // Check for marquee containers on the current page
    const leftToRightContainers = document.querySelectorAll("#marquee_animate_left_to_right");
    const rightToLeftContainers = document.querySelectorAll("#marquee_animate_right_to_left");

    if (leftToRightContainers.length) {
        leftToRightContainers.forEach((container) => {
            setupMarquee(container, "leftToRight");
        });
    }

    if (rightToLeftContainers.length) {
        rightToLeftContainers.forEach((container) => {
            setupMarquee(container, "rightToLeft");
        });
    }
}

// Run the function only if the marquee elements are present in the DOM
if (document.querySelector("#marquee_animate_left_to_right") || document.querySelector("#marquee_animate_right_to_left")) {
    window.addEventListener("load", initializeMarquee);
}
