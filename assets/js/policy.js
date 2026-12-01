"use strict";

function policySections(key, locale) {
  return key === "privacy" ? privacyDraft[locale] : termsDraft[locale];
}

function renderPolicy(container, key, locale, headingTag) {
  const sections = policySections(key, locale).map(([heading, text]) => {
    const section = document.createElement("section");
    const title = document.createElement(headingTag);
    const paragraph = document.createElement("p");
    title.textContent = heading;
    paragraph.textContent = text;
    section.append(title, paragraph);
    return section;
  });
  container.replaceChildren(...sections);
}

const policyPage = document.querySelector("[data-policy-page]");
if (policyPage) {
  const policyLanguage = document.querySelector("#language");
  const key = policyPage.dataset.policyPage;
  initializeLanguage(policyLanguage, () => {
    const locale = policyLanguage.value;
    document.title = legalLabels[locale][key] + " | HorecaMatch";
    renderPolicy(policyPage.querySelector(".policy-content"), key, locale, "h2");
  });
}

const policyDialog = document.querySelector("#policy-dialog");
if (policyDialog && typeof policyDialog.showModal === "function") {
  const title = policyDialog.querySelector("#dialog-policy-title");
  const body = policyDialog.querySelector(".policy-dialog-body");
  let opener;

  for (const link of document.querySelectorAll("[data-policy-dialog]")) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const locale = document.documentElement.lang;
      const key = link.dataset.policyDialog;
      title.textContent = legalLabels[locale][key];
      const draft = document.createElement("p");
      draft.className = "policy-draft";
      draft.textContent = legalLabels[locale].draft;
      renderPolicy(body, key, locale, "h3");
      body.prepend(draft);
      policyDialog.showModal();
      body.scrollTop = 0;
      title.focus();
    });
  }

  policyDialog.querySelector("[data-policy-close]").addEventListener("click", () => policyDialog.close());
  policyDialog.addEventListener("close", () => {
    opener?.focus();
    opener = undefined;
  });
}
