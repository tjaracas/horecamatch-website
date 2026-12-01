"use strict";

const optionValues = {
  positions: ["chef_cook", "sushi_chef", "kitchen_assistant", "dishwasher", "waiter", "bartender", "barista", "runner", "cashier", "host", "restaurant_manager", "supervisor", "housekeeping", "other"],
  experience: ["none", "under_1_year", "1_to_3_years", "3_to_5_years", "over_5_years"],
  availability: ["immediately", "within_2_weeks", "within_1_month", "flexible"],
  employmentStatus: ["actively_looking", "employed_open", "unavailable"],
  communicationLanguage: ["en", "nl", "es", "pap"],
};

const language = document.querySelector("#language");
const form = document.querySelector("#registration-preview");
const feedback = form.querySelector(".preview-feedback");
const fields = [
  "firstName", "lastName", "whatsapp", "email", "positions",
  "experience", "availability", "employmentStatus", "communicationLanguage",
].map((id) => document.getElementById(id));
const positionInputs = [];
const optionLabels = {};
let feedbackKey;

for (const [group, values] of Object.entries(optionValues)) {
  const container = document.getElementById(group);
  if (group === "positions") {
    optionLabels[group] = values.map((value) => {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = value;
      checkbox.setAttribute("aria-describedby", "positions-hint");
      positionInputs.push(checkbox);
      const caption = document.createElement("span");
      label.append(checkbox, caption);
      container.append(label);
      return caption;
    });
  } else {
    const placeholder = new Option("", "");
    placeholder.defaultSelected = true;
    container.add(placeholder);
    optionLabels[group] = values.map((value) => {
      const option = new Option("", value);
      container.add(option);
      return option;
    });
  }
}

function fieldError(field) {
  switch (field.id) {
    case "firstName":
    case "lastName":
      return field.value.trim() ? "" : field.id + "Required";
    case "whatsapp": {
      const value = field.value.trim();
      if (!value || value === "+599") return "phoneRequired";
      const digits = value.replace(/[().\s-]/g, "");
      return /^\+[1-9]\d{6,14}$/.test(digits) ? "" : "phoneInvalid";
    }
    case "email":
      return field.validity.typeMismatch ? "emailInvalid" : "";
    case "positions":
      return positionInputs.some((checkbox) => checkbox.checked) ? "" : "positionRequired";
    default:
      return field.value ? "" : "choiceRequired";
  }
}

function showFieldError(field, key) {
  const error = document.getElementById(field.id + "-error");
  const controls = field.id === "positions" ? positionInputs : [field];
  for (const control of controls) {
    const descriptions = [];
    if (field.id === "whatsapp") descriptions.push("whatsapp-hint");
    if (field.id === "positions" && !key) descriptions.push("positions-hint");
    if (key) {
      descriptions.push(error.id);
      control.setAttribute("aria-invalid", "true");
    } else {
      control.removeAttribute("aria-invalid");
    }

    if (descriptions.length) {
      control.setAttribute("aria-describedby", descriptions.join(" "));
    } else {
      control.removeAttribute("aria-describedby");
    }
  }
  error.textContent = key ? registrationCopy[language.value][key] : "";
  error.hidden = !key;
}

function showFeedback(key) {
  feedbackKey = key;
  feedback.textContent = key ? registrationCopy[language.value][key] : "";
}

function checkPreview() {
  let firstInvalid;
  for (const field of fields) {
    const key = fieldError(field);
    showFieldError(field, key);
    if (key) firstInvalid ??= field.id === "positions" ? positionInputs[0] : field;
  }
  showFeedback(firstInvalid ? "invalid" : "checked");
  firstInvalid?.focus();
}

function updateLanguage() {
  const copy = registrationCopy[language.value];
  document.title = copy.heading + " | HorecaMatch";
  for (const element of document.querySelectorAll("[data-copy]")) {
    element.textContent = copy[element.dataset.copy];
  }
  for (const [group, labels] of Object.entries(optionLabels)) {
    labels.forEach((label, index) => {
      label.textContent = copy.options[group][index];
    });
    if (group !== "positions") {
      document.getElementById(group).options[0].textContent = copy.choose;
    }
  }
  for (const field of fields) {
    if (!document.getElementById(field.id + "-error").hidden) showFieldError(field, fieldError(field));
  }
  showFeedback(feedbackKey);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkPreview();
});
form.querySelector("#check-preview").addEventListener("click", checkPreview);
form.addEventListener("input", (event) => {
  const control = event.target;
  const field = control.type === "checkbox" ? document.getElementById("positions") : control;
  if (control.hasAttribute("aria-invalid")) showFieldError(field, fieldError(field));
  showFeedback("");
});
window.addEventListener("pagehide", () => {
  form.reset();
  for (const field of fields) showFieldError(field, "");
  showFeedback("");
});

initializeLanguage(language, updateLanguage);
form.hidden = false;
