
window.prepareFadeIns = function(page) {

    const boxes = page.querySelectorAll(".fadeIn");

    boxes.forEach((box) => {

        if (box.dataset.animated) return;

        box.dataset.animated = "true";

        gsap.set(box, {
            y: 50,
            opacity: 0
        });

        gsap.to(box, {
            scrollTrigger: {
                trigger: box,
                start: "top 90%",
                toggleActions: "play none none none"
            },
            y: 0,
            opacity: 1,
            duration: 1
        });

    });

};
