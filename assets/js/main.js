"use strict";

const translations = {
  en: {
    signin: "Already registered? Sign in",
    language: "Language",
    launch: "Now available in Curaçao",
    taglineStart: "Connecting people.",
    taglineEnd: "Building teams.",
    intro: "A new way for hospitality talent and local employers to find each other in Curaçao.",
    jobs: "Find a Job",
    staff: "Find Staff",
    free: "Registration is free for job seekers.",
    title: "HorecaMatch | Hospitality recruitment in Curaçao",
    description: "HorecaMatch is now available in Curaçao, connecting hospitality job seekers with local employers. Registration is free for job seekers.",
  },
  nl: {
    signin: "Al geregistreerd? Inloggen",
    language: "Taal",
    launch: "Nu beschikbaar op Curaçao",
    taglineStart: "Mensen verbinden.",
    taglineEnd: "Teams bouwen.",
    intro: "Een nieuwe manier voor horecatalent en lokale werkgevers om elkaar te vinden op Curaçao.",
    jobs: "Vind een baan",
    staff: "Vind personeel",
    free: "Registreren is gratis voor werkzoekenden.",
    title: "HorecaMatch | Horecapersoneel werven op Curaçao",
    description: "HorecaMatch brengt werkzoekenden in de horeca en lokale werkgevers op Curaçao samen. Registreren is gratis voor werkzoekenden.",
  },
  es: {
    signin: "¿Ya estás registrado? Inicia sesión",
    language: "Idioma",
    launch: "Ya disponible en Curazao",
    taglineStart: "Conectamos personas.",
    taglineEnd: "Formamos equipos.",
    intro: "Una nueva forma de conectar a quienes buscan trabajo en hostelería con empleadores locales en Curazao.",
    jobs: "Encuentra trabajo",
    staff: "Encuentra personal",
    free: "El registro es gratuito para quienes buscan trabajo.",
    title: "HorecaMatch | Empleo en hostelería en Curazao",
    description: "HorecaMatch conecta a quienes buscan trabajo en hostelería con empleadores locales en Curazao. El registro es gratuito para quienes buscan trabajo.",
  },
  pap: {
    signin: "Bo a registrá kaba? Inisiá seshon",
    language: "Idioma",
    launch: "Disponibel awor na Kòrsou",
    taglineStart: "Nos ta konektá hende.",
    taglineEnd: "Nos ta forma tim.",
    intro: "Un manera nobo pa hende ku ta buska trabou den sektor di hospitalidat i dunadó di trabou lokal haña otro na Kòrsou.",
    jobs: "Haña un trabou",
    staff: "Haña personal",
    free: "Registrashon ta gratis pa hende ku ta buska trabou.",
    title: "HorecaMatch | Trabou den hospitalidat na Kòrsou",
    description: "HorecaMatch ta konektá hende ku ta buska trabou den hospitalidat ku dunadó di trabou lokal na Kòrsou. Registrashon ta gratis pa hende ku ta buska trabou.",
  },
};

const language = document.querySelector("#language");
const copy = document.querySelectorAll("[data-copy]");
const descriptions = document.querySelectorAll('meta[name="description"], meta[property="og:description"]');
const socialTitle = document.querySelector('meta[property="og:title"]');
function updateLanguage() {
  const translation = translations[language.value];
  document.title = translation.title;
  socialTitle.content = translation.title;
  for (const description of descriptions) {
    description.content = translation.description;
  }
  for (const element of copy) {
    element.textContent = translation[element.dataset.copy];
  }
}

initializeLanguage(language, updateLanguage);

document.querySelector(".actions").hidden = false;
