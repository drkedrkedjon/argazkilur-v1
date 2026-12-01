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

const appleMapsLinks = document.querySelectorAll("[data-map-link]");
const isAppleDevice = /(Macintosh|iPhone|iPad|iPod)/i.test(navigator.userAgent);

if (isAppleDevice) {
  const appleMapsUrl =
    "https://maps.apple.com/place?map=explore&place-id=IA3CCC4205AB4DDF&address=Calle+Bolue%2C+3BIS%2C+48991+Getxo%2C+Bizkaia%2C+Spain&coordinate=43.350724%2C-3.008596&name=Argazkilur&_provider=9902";

  appleMapsLinks.forEach((link) => {
    link.href = appleMapsUrl;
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
