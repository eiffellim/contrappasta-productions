document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger)
    // gsap code here!
   });

const boxes = document.querySelectorAll(".fadeIn");

console.log(boxes);

boxes.forEach( (box)=>{

    gsap.from(box, {
        scrollTrigger: box,
        y: 50,
        opacity:0,
        duration: 1
    });

})
