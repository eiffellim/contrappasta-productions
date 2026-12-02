
function showPage(pageName, clickedLink) {
    const pages = document.querySelectorAll('.gallery-page');
    const links = document.querySelectorAll('.gallery-nav a');

    // Hide all gallery pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Remove active class from all navigation links
    links.forEach(link => {
        link.classList.remove('active');
    });

    // Show the selected gallery page
    document.getElementById(pageName).classList.add('active');

    // Underline the selected navigation link
    clickedLink.classList.add('active');
}

// Show EVE by default
showPage('gallery-default', document.querySelector('.gallery-nav a'));
