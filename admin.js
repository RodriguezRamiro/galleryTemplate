/* //galleryTemplate/admin.js */

const loginForm = document.getElementById("admin-login-form");
const loginMessage = document.getElementById("admin-login-message");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email =
        document.getElementById("admin-email").value.trim();

    const password =
        document.getElementById("admin-password").value;

    loginMessage.textContent = "Signing in...";

    const { data, error } =
        await window.supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if (error) {

        console.error("Admin login failed:", error);

        loginMessage.textContent =
            "Unable to sign in. Please check your credentials.";

            return;
    }

    console.log("Admin authenticated:", data.user);

    loginMessage.textContent =
        "Authentication successful.";

    window.location.href = "./admin-dashboard.html";


    });

    /* Password Reset Redirect */

const forgotPasswordLink =
    document.getElementById("admin-forgot-password");

forgotPasswordLink.addEventListener("click", async (event) => {
    event.preventDefault();

    const email =
        document.getElementById("admin-email").value.trim();

    if (!email) {
        loginMessage.textContent =
            "Enter your email address first.";
        return;
    }

    loginMessage.textContent =
        "Sending password recovery email...";

    const { error } =
        await window.supabaseClient.auth.resetPasswordForEmail(
            email,
            {
                redirectTo:
                    `${window.location.origin}/reset-password.html`
            }
        );

    if (error) {
        console.error("password recovery failed:", error);
        loginMessage.textContent =
            "Unable to send recovery email. Please try again.";
        return;
    }

    loginMessage.textContent =
        "Password recovery email sent. Check your inbox.";
});

/* =====================================================
   ADMIN THEME SYSTEM

   Preserves the visitor's theme preference across pages.
===================================================== */

function initializeAdminTheme() {

    const themeToggle = docuemnt.querySelector(".theme-toggle");
    const savedTheme = localStorage.getItme("atelier-theme");

    const theme =
        savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : "light";

        applyAdminTheme(theme);

        themeToggle?.addEventListener("click", toggleAdminTheme);

}

function toggleAdmintheme() {

    const currentTheme = document.documentElement.dataset.theme;

    const nextTheme =
        currentTheme === "dark"
            ? "ligth"
            : "dark";

    applyAdminTheme(nextTheme);

    localStorage.setItem("atelier-theme", nextTheme);
}


function applyAdminTheme(theme) {

    document.documentElement.dataset.theme = theme;

    const themeToggle = document.querySelector(".theme-toggle");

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


/* Initialize admin theme */

initializeAdminTheme();