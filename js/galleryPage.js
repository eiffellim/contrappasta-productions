
document.addEventListener("DOMContentLoaded", () => {

    // MAIN GALLERY TABS
    const galleryPages = document.querySelectorAll(".gallery-page");
    const galleryButtons = document.querySelectorAll(".gallery-nav .gallerynav-button");

    // CHARACTER TABS
    const characterPages = document.querySelectorAll(".character-page");
    const characterButtons = document.querySelectorAll(".concept-charnav .gallerynav-button");


    // Show gallery page
    window.showPage = function(pageId, button) {

        const selectedPage = document.getElementById(pageId);
        if (!selectedPage) return false;

        galleryPages.forEach(page => page.classList.remove("active"));
        galleryButtons.forEach(btn => btn.classList.remove("active"));

        selectedPage.classList.add("active");

        if (button) button.classList.add("active");

        requestAnimationFrame(() => {

            window.prepareFadeIns(selectedPage);
            ScrollTrigger.refresh();

            // Scroll to the top of the gallery content
            document.querySelector(".gallery-content").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

        return false;
    };


    // Show character page
    window.showCharacter = function(characterId, button) {

        const selectedCharacter = document.getElementById(characterId);
        if (!selectedCharacter) return false;

        characterPages.forEach(page => page.classList.remove("active"));
        characterButtons.forEach(btn => btn.classList.remove("active"));

        selectedCharacter.classList.add("active");

        if (button) button.classList.add("active");

        requestAnimationFrame(() => {

            window.prepareFadeIns(selectedCharacter);
            ScrollTrigger.refresh();

            // Scroll to the top of the character content
            document.querySelector(".concept-charnav-content").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

        return false;
    };


    // ACTIVATE DEFAULT GALLERY
    const defaultGallery = document.getElementById("gallery-default");

    if (defaultGallery) {
        defaultGallery.classList.add("active");
        galleryButtons[0]?.classList.add("active");
    }


    // ACTIVATE DEFAULT CHARACTER
    const defaultCharacter = document.getElementById("concept-eve");

    if (defaultCharacter) {
        defaultCharacter.classList.add("active");
        characterButtons[0]?.classList.add("active");
    }


    // INITIALISE ANIMATIONS AFTER DEFAULT PAGES ARE VISIBLE
    requestAnimationFrame(() => {

        window.prepareFadeIns(document);
        ScrollTrigger.refresh();

    });

});
