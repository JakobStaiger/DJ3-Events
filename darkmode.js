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