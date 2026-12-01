"use strict";

function initializeLanguage(select, update) {
  const currentUrl = new URL(window.location.href);
  const requested = currentUrl.searchParams.get("lang");
  if ([...select.options].some((option) => option.value === requested)) {
    select.value = requested;
  }

  function applyLanguage() {
    document.documentElement.lang = select.value;
    for (const link of document.querySelectorAll("[data-language-link]")) {
      const url = new URL(link.getAttribute("href"), currentUrl);
      url.searchParams.set("lang", select.value);
      link.href = url.href;
    }
    updateLegalLabels(select.value);
    update();
  }

  select.addEventListener("change", () => {
    currentUrl.searchParams.set("lang", select.value);
    applyLanguage();
    if (currentUrl.protocol !== "file:") {
      window.history.replaceState(null, "", currentUrl.href);
    }
  });

  applyLanguage();
  select.closest(".language").hidden = false;
}
