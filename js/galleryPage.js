
document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);

    function showPage(pageName, clickedLink) {

        const pages = document.querySelectorAll(".gallery-page");
        const links = document.querySelectorAll(".gallery-nav a");

        // Hide all gallery pages
        pages.forEach(page => {
            page.classList.remove("active");
        });

        // Remove active navigation links
        links.forEach(link => {
            link.classList.remove("active");
        });

        const selectedPage = document.getElementById(pageName);

        // Prepare animations before displaying page
        window.prepareFadeIns(selectedPage);

        // Display selected page
        selectedPage.classList.add("active");

        // Activate navigation link
        clickedLink.classList.add("active");

        // Refresh ScrollTrigger
        ScrollTrigger.refresh();

    }

    // Make function available to HTML onclick
    window.showPage = showPage;

    // Show EVE by default
    showPage(
        "gallery-default",
        document.querySelector(".gallery-nav a")
    );

});
