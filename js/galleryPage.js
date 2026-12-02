
function showPage(pageName, clickedLink) {
    const pages = document.querySelectorAll('.chardesign-page');
    const links = document.querySelectorAll('.chardesign-nav a');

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
showPage('chardesign-eve', document.querySelector('.chardesign-nav a'));
