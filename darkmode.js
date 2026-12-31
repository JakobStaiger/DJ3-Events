const themeSelect = document.getElementById("theme-select");

const themeKey = "dj3-theme";

const systemPreference = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

function applyTheme(mode) {

    let theme = mode;

    if (mode === "system") {
        theme = systemPreference.matches ? "dark" : "light";
    }

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );
}

// Gespeicherte Einstellung laden
const savedMode = localStorage.getItem(themeKey) || "dark";

themeSelect.value = savedMode;
applyTheme(savedMode);

// Auswahl ändern
themeSelect.addEventListener("change", () => {

    const selectedMode = themeSelect.value;

    localStorage.setItem(themeKey, selectedMode);

    applyTheme(selectedMode);

});

// Änderungen der Systemeinstellung erkennen
systemPreference.addEventListener("change", () => {

    const currentMode = localStorage.getItem(themeKey) || "dark";

    if (currentMode === "system") {
        applyTheme("system");
    }

});

document.addEventListener("DOMContentLoaded", () => {

    const dialog = document.getElementById("settings-dialog");
    const openButton = document.getElementById("settings-open");
    const closeButton = document.getElementById("settings-close");
    const themeSelect = document.getElementById("theme-select");

    const themeKey = "dj3-theme";

    const systemPreference = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    // Theme anwenden
    function applyTheme(mode) {

        let theme = mode;

        if (mode === "system") {
            theme = systemPreference.matches ? "dark" : "light";
        }

        document.documentElement.dataset.theme = theme;
    }

    // Gespeicherte Einstellung laden
    const savedMode = localStorage.getItem(themeKey) || "dark";

    themeSelect.value = savedMode;
    applyTheme(savedMode);

    // Theme wechseln
    themeSelect.addEventListener("change", () => {

        const selectedMode = themeSelect.value;

        localStorage.setItem(themeKey, selectedMode);

        applyTheme(selectedMode);

    });

    // Systemeinstellung beobachten
    systemPreference.addEventListener("change", () => {

        if (localStorage.getItem(themeKey) === "system") {
            applyTheme("system");
        }

    });

    // Popup öffnen
    openButton.addEventListener("click", () => {
        dialog.showModal();
    });

    // Popup schließen
    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    // Klick außerhalb des Popups
    dialog.addEventListener("click", (event) => {

        if (event.target === dialog) {
            dialog.close();
        }

    });

});