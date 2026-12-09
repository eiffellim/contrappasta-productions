
gsap.registerPlugin(ScrollTrigger);

// Initialise fade-ins only inside visible sections
window.prepareFadeIns = function(page = document) {

    if (!page) return;

    let boxes = [];

    // Include the page itself if it has the fadeIn class
    if (page.matches && page.matches(".fadeIn")) {
        boxes.push(page);
    }

    // Find fade-ins inside the selected page
    boxes.push(...page.querySelectorAll(".fadeIn"));

    boxes.forEach((box) => {

        // Ignore elements inside hidden gallery or character pages
        const hiddenParent = box.closest(
            ".gallery-page:not(.active), .character-page:not(.active)"
        );

        if (hiddenParent) return;

        // Don't initialise the same element twice
        if (box.dataset.animated === "true") return;

        box.dataset.animated = "true";

        gsap.set(box, {
            y: 50,
            opacity: 0
        });

        gsap.to(box, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: box,
                start: "top 90%",
                toggleActions: "play none none none"
            }
        });

    });

};

// Initialise visible elements when the document loads
document.addEventListener("DOMContentLoaded", () => {

    window.prepareFadeIns(document);

    ScrollTrigger.refresh();

});
