
document.addEventListener("DOMContentLoaded", () => {

    // MAIN GALLERY NAVIGATION
    window.showPage = function(pageName, clickedLink) {

        const pages = document.querySelectorAll(
            ".concpetdes-content > .gallery-page"
        );

        const links = document.querySelectorAll(
            ".gallery-nav a"
        );

        // Hide all main pages
        pages.forEach(page => {
            page.classList.remove("active");
        });

        // Reset main navigation
        links.forEach(link => {
            link.classList.remove("active");
        });

        const selectedPage = document.getElementById(pageName);

        if (!selectedPage) return;

        // Show selected main page
        selectedPage.classList.add("active");

        if (clickedLink) {
            clickedLink.classList.add("active");
        }

        if (window.ScrollTrigger) {
            ScrollTrigger.refresh();
        }
    };


    // CHARACTER SUB-NAVIGATION
    window.showCharacter = function(pageName, clickedLink) {

        const characterPages = document.querySelectorAll(
            "#gallery-default .character-page"
        );

        const characterLinks = document.querySelectorAll(
            ".concept-charnav a"
        );

        // Hide all character content
        characterPages.forEach(page => {
            page.classList.remove("active");
        });

        // Reset character navigation
        characterLinks.forEach(link => {
            link.classList.remove("active");
        });

        const selectedCharacter = document.getElementById(pageName);

        if (!selectedCharacter) return;

        // Show selected character
        selectedCharacter.classList.add("active");

        if (clickedLink) {
            clickedLink.classList.add("active");
        }

        if (window.ScrollTrigger) {
            ScrollTrigger.refresh();
        }
    };


    // DEFAULT MAIN PAGE: CHARACTERS
    showPage(
        "gallery-default",
        document.querySelector(".gallery-nav a")
    );

    // DEFAULT CHARACTER: EVE
    showCharacter(
        "concept-eve",
        document.querySelector(".concept-charnav a")
    );

});
