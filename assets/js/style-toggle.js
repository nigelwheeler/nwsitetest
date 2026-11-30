/* assets/js/style-toggle.js */
(function () {
  const STORAGE_KEY = "nw_custom_styling_enabled";
  const ACTIVE_CLASS = "nw-custom-style-active";

  function readState() {
    try {
      const val = window.localStorage.getItem(STORAGE_KEY);
      return val === "true"; //null ? true : val === "true";
    } catch (e) {
      return true;
    }
  }

  function writeState(enabled) {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch (e) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function applyState(enabled) {
    document.documentElement.classList.toggle(ACTIVE_CLASS, enabled);
    document.documentElement.dataset.nwCustomStyle = enabled ? "on" : "off";
    document.querySelectorAll("[data-style-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(enabled));
      btn.textContent = enabled ? "Custom Styling: ON" : "Custom Styling: OFF";
    });
  }

  let currentState = readState();
  applyState(currentState);

  document.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-style-toggle]");
    if (!btn) return;
    currentState = !currentState;
    writeState(currentState);
    applyState(currentState);
  });
})();
