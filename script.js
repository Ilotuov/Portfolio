"use strict";
const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
// Preserve the current section when switching language.
const languageLink = document.querySelector(".language");
if (languageLink) {
  const base = languageLink.getAttribute("href");
  const updateLanguageLink = () => {
    languageLink.setAttribute("href", base + location.hash);
  };
  updateLanguageLink();
  window.addEventListener("hashchange", updateLanguageLink);
}
