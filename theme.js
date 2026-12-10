/* //galleryTemplate/theme.js */


/* =====================================================
   CRAFTMANCER STUDIOS
   SHARED THEME SYSTEM

   Responsible for:
   - Applying the saved theme
   - Toggling between light and dark
   - Persisting visitor preferences
   - Updating theme-toggle accessibility labels

   Shared across all pages.
===================================================== */

(() => {

    const THEME_KEY = "atelier-theme";

    function initializeTheme() {

        const savedTheme = localStorage.getItem(THEME_KEY);

        const theme =
            savedTheme === "dark" || savedTheme === "light"
                ? savedTheme
                : "light";

        applyTheme(theme);

        const themeToggle =
            document.querySelector(".theme-toggle");

        themeToggle?.addEventListener("click", toggleTheme);
    }


    function toggleTheme() {

        const currentTheme =
            document.documentElement.dataset.theme;

        const nextTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        applyTheme(nextTheme);

        localStorage.setItem(THEME_KEY, nextTheme);
    }


    function applyTheme(theme) {

        document.documentElement.dataset.theme = theme;

        const themeToggle =
            document.querySelector(".theme-toggle");

        if (!themeToggle) {
            return;
        }

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }


    /* Initialize shared theme */

    initializeTheme();

})();
