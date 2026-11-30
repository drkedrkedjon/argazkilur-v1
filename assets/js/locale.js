const locales = ["eu", "es"];
const languageLink = document.querySelector(".hero-lang a[data-locale]");

function saveLocale(locale) {
  if (!locales.includes(locale)) {
    return;
  }

  try {
    localStorage.setItem("locale", locale);
  } catch (error) {
    console.warn("Could not save the language preference.", error);
  }
}

if (languageLink) {
  languageLink.addEventListener("click", () => {
    saveLocale(languageLink.dataset.locale);
  });
}

if (document.documentElement.hasAttribute("data-locale-redirect")) {
  let savedLocale;

  try {
    savedLocale = localStorage.getItem("locale");
  } catch (error) {
    console.warn("Could not read the saved language preference.", error);
  }

  const browserLocale = (navigator.languages || [navigator.language])
    .map((language) => language.slice(0, 2).toLowerCase())
    .find((language) => locales.includes(language));
  const preferred = locales.includes(savedLocale)
    ? savedLocale
    : browserLocale || "es";

  saveLocale(preferred);
  window.location.replace(`/${preferred}/`);
}
