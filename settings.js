/* DJ3 Events – Einstellungen für Darstellung und Popup */
document.addEventListener("DOMContentLoaded", () => {
    const dialog = document.getElementById("settings-dialog");
    const openButton = document.getElementById("settings-open");
    const closeButton = document.getElementById("settings-close");
    const themeSelect = document.getElementById("theme-select");

    const themeKey = "dj3-theme";
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");

    function getSavedMode() {
        const saved = localStorage.getItem(themeKey);
        return ["dark", "light", "system"].includes(saved) ? saved : "dark";
    }

    function applyTheme(mode) {
        const effectiveTheme = mode === "system"
            ? (systemPreference.matches ? "dark" : "light")
            : mode;

        document.documentElement.dataset.theme = effectiveTheme;
    }

    // Gespeicherte Auswahl laden; ohne gespeicherte Auswahl bleibt Dark Standard.
    const savedMode = getSavedMode();
    if (themeSelect) {
        themeSelect.value = savedMode;
        themeSelect.addEventListener("change", () => {
            const selectedMode = themeSelect.value;
            localStorage.setItem(themeKey, selectedMode);
            applyTheme(selectedMode);
        });
    }
    applyTheme(savedMode);

    // Wenn sich das Betriebssystem ändert, nur im Modus "system" reagieren.
    const handleSystemChange = () => {
        if (getSavedMode() === "system") {
            applyTheme("system");
        }
    };

    if (typeof systemPreference.addEventListener === "function") {
        systemPreference.addEventListener("change", handleSystemChange);
    } else if (typeof systemPreference.addListener === "function") {
        systemPreference.addListener(handleSystemChange);
    }

    // Popup öffnen und schließen.
    if (dialog && openButton) {
        openButton.addEventListener("click", () => {
            if (typeof dialog.showModal === "function") {
                dialog.showModal();
                openButton.setAttribute("aria-expanded", "true");
            }
        });

        dialog.addEventListener("close", () => {
            openButton.setAttribute("aria-expanded", "false");
            openButton.focus();
        });

        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    }

    if (dialog && closeButton) {
        closeButton.addEventListener("click", () => dialog.close());
    }
});
