"use strict";

const translations = {
  en: {
    language: "Language",
    launch: "Coming soon to Curaçao",
    taglineStart: "Connecting people.",
    taglineEnd: "Building teams.",
    intro: "A new way for hospitality talent and local employers to find each other in Curaçao.",
    jobs: "Find a Job",
    staff: "Find Staff",
    free: "Registration will be free for job seekers.",
    jobsNotice: "Job seeker registration will open when HorecaMatch launches in Curaçao. Registration will be free.",
    staffNotice: "Employer registration will open when HorecaMatch launches in Curaçao.",
    title: "HorecaMatch | Hospitality recruitment in Curaçao",
    description: "HorecaMatch is coming soon to Curaçao, connecting hospitality job seekers with local employers. Registration will be free for job seekers.",
  },
  nl: {
    language: "Taal",
    launch: "Binnenkort op Curaçao",
    taglineStart: "Mensen verbinden.",
    taglineEnd: "Teams bouwen.",
    intro: "Een nieuwe manier voor horecatalent en lokale werkgevers om elkaar te vinden op Curaçao.",
    jobs: "Vind een baan",
    staff: "Vind personeel",
    free: "Registreren is straks gratis voor werkzoekenden.",
    jobsNotice: "Werkzoekenden kunnen zich gratis registreren zodra HorecaMatch op Curaçao van start gaat.",
    staffNotice: "Werkgevers kunnen zich registreren zodra HorecaMatch op Curaçao van start gaat.",
    title: "HorecaMatch | Horecapersoneel werven op Curaçao",
    description: "HorecaMatch brengt binnenkort werkzoekenden in de horeca en lokale werkgevers op Curaçao samen. Registreren is straks gratis voor werkzoekenden.",
  },
  es: {
    language: "Idioma",
    launch: "Próximamente en Curazao",
    taglineStart: "Conectamos personas.",
    taglineEnd: "Formamos equipos.",
    intro: "Una nueva forma de conectar a quienes buscan trabajo en hostelería con empleadores locales en Curazao.",
    jobs: "Encuentra trabajo",
    staff: "Encuentra personal",
    free: "El registro será gratuito para quienes buscan trabajo.",
    jobsNotice: "Podrás registrarte gratis para buscar trabajo cuando HorecaMatch se lance en Curazao.",
    staffNotice: "El registro para empleadores se abrirá cuando HorecaMatch se lance en Curazao.",
    title: "HorecaMatch | Empleo en hostelería en Curazao",
    description: "HorecaMatch conectará pronto a quienes buscan trabajo en hostelería con empleadores locales en Curazao. El registro será gratuito para quienes buscan trabajo.",
  },
  pap: {
    language: "Idioma",
    launch: "Pronto na Kòrsou",
    taglineStart: "Nos ta konektá hende.",
    taglineEnd: "Nos ta forma tim.",
    intro: "Un manera nobo pa hende ku ta buska trabou den sektor di hospitalidat i dunadó di trabou lokal haña otro na Kòrsou.",
    jobs: "Haña un trabou",
    staff: "Haña personal",
    free: "Registrashon lo ta gratis pa hende ku ta buska trabou.",
    jobsNotice: "Ora HorecaMatch kuminsá na Kòrsou, hende ku ta buska trabou por registrá gratis.",
    staffNotice: "Dunadó di trabou por registrá ora HorecaMatch kuminsá na Kòrsou.",
    title: "HorecaMatch | Trabou den hospitalidat na Kòrsou",
    description: "Pronto HorecaMatch lo konektá hende ku ta buska trabou den hospitalidat ku dunadó di trabou lokal na Kòrsou. Registrashon lo ta gratis pa hende ku ta buska trabou.",
  },
};

const language = document.querySelector("#language");
const copy = document.querySelectorAll("[data-copy]");
const descriptions = document.querySelectorAll('meta[name="description"], meta[property="og:description"]');
const socialTitle = document.querySelector('meta[property="og:title"]');
const notice = document.querySelector(".notice");
let activeAction;

function updateNotice() {
  if (activeAction) {
    notice.textContent = translations[language.value][activeAction];
  }
}

function updateLanguage() {
  const translation = translations[language.value];
  document.documentElement.lang = language.value;
  document.title = translation.title;
  socialTitle.content = translation.title;
  for (const description of descriptions) {
    description.content = translation.description;
  }
  for (const element of copy) {
    element.textContent = translation[element.dataset.copy];
  }
  updateNotice();
}

language.value = "en";
language.addEventListener("change", updateLanguage);

for (const button of document.querySelectorAll("[data-action]")) {
  button.addEventListener("click", () => {
    activeAction = button.dataset.action;
    updateNotice();
  });
}

document.querySelector(".language").hidden = false;
document.querySelector(".actions").hidden = false;
