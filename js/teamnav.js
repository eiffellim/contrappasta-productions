
document.addEventListener("DOMContentLoaded", () => {

  // Controls whether the page is currently navigating to a section
  let isNavigating = false;
  let navigationTimeout;


  // Get every navigation link that points to a section
  const navItems = [
      ...document.querySelectorAll(
          ".teamnav-item[href], .teamnav-subitem[href]"
      )
  ].map(link => {
      const id = link.getAttribute("href").substring(1);

      return {
          link,
          section: document.getElementById(id)
      };
  }).filter(item => item.section);


  // Click navigation links to scroll to their sections
  navItems.forEach(({ link, section }) => {
      link.addEventListener("click", event => {
          event.preventDefault();

          // Pause scroll-based icon updates
          isNavigating = true;
          clearTimeout(navigationTimeout);

          // Immediately activate the clicked link
          navItems.forEach(({ link }) => {
              link.classList.remove("is-active");
          });

          link.classList.add("is-active");

          // Scroll to the selected section
          section.scrollIntoView({
              behavior: "smooth",
              block: "start"
          });

          // Resume normal updates after scrolling
          navigationTimeout = setTimeout(() => {
              isNavigating = false;
              updateActiveIcon();
          }, 1200);
      });
  });


  // Dropdown toggle: each menu operates independently
  document.querySelectorAll(".teamnav-dropdown").forEach(dropdown => {
      const toggle = dropdown.querySelector(".teamnav-link");

      if (!toggle) return;

      toggle.addEventListener("click", event => {
          event.preventDefault();

          const isOpen = dropdown.classList.toggle("is-open");

          toggle.setAttribute("aria-expanded", String(isOpen));
      });
  });


  // Update active navigation icons only
  function updateActiveIcon() {

      // Don't update icons while navigating to a clicked section
      if (isNavigating) return;

      const threshold = 180;
      let activeItem = null;

      navItems.forEach(item => {
          const position = item.section.getBoundingClientRect().top;

          if (position <= threshold) {
              if (
                  !activeItem ||
                  position > activeItem.section.getBoundingClientRect().top
              ) {
                  activeItem = item;
              }
          }
      });


      // At the bottom of the page, activate the last section
      if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      ) {
          activeItem = navItems[navItems.length - 1];
      }


      // Remove active state from all links
      navItems.forEach(({ link }) => {
          link.classList.remove("is-active");
      });


      // Apply active state to the current link
      if (activeItem) {
          activeItem.link.classList.add("is-active");
      }
  }


  // Listen for manual scrolling and resizing
  window.addEventListener("scroll", updateActiveIcon, {
      passive: true
  });

  window.addEventListener("resize", updateActiveIcon);

  updateActiveIcon();

});
