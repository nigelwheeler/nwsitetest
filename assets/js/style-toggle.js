(function () {
  var STORAGE_KEY = "nw_custom_styling_enabled";
  var ACTIVE_CLASS = "nw-custom-style-active";

  function readSavedPreference() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "true";
    } catch (e) {
      return false;
    }
  }

  function writeSavedPreference(isOn) {
    try {
      window.localStorage.setItem(STORAGE_KEY, isOn ? "true" : "false");
    } catch (e) {
      // Ignore storage errors
    }
  }

  function getToggleButton() {
    return document.getElementById("nw-style-toggle") || document.querySelector(".style-toggle-btn");
  }

  function isStyleActive() {
    return document.documentElement.classList.contains(ACTIVE_CLASS);
  }

  function renderUI() {
    var active = isStyleActive();

    var btn = getToggleButton();
    if (btn) {
      btn.setAttribute("aria-checked", active ? "true" : "false");
      btn.textContent = active ? "Custom Styling: ON" : "Custom Styling: OFF";
    }

    var logo = document.querySelector(".brand-logo");
    if (logo) {
      var nextLogo = active
        ? logo.getAttribute("data-logo-custom")
        : logo.getAttribute("data-logo-default");
      if (nextLogo && logo.getAttribute("src") !== nextLogo) {
        logo.setAttribute("src", nextLogo);
      }
    }
  }

  function setStyleActive(isOn) {
    document.documentElement.classList.toggle(ACTIVE_CLASS, Boolean(isOn));
    writeSavedPreference(Boolean(isOn));
    renderUI();
  }

  function onDocumentClick(event) {
    var btn = getToggleButton();
    if (!btn) return;
    if (event.target === btn || btn.contains(event.target)) {
      event.preventDefault();
      var nextState = !isStyleActive();
      setStyleActive(nextState);
    }
  }

  function start() {
    document.documentElement.classList.toggle(ACTIVE_CLASS, readSavedPreference());
    renderUI();
    document.addEventListener("click", onDocumentClick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();