"use strict";

const legalLabels = {
  en: {
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    navigation: "Legal information",
    back: "← Back to home",
    language: "Language",
    close: "Close policy",
    draft: "Draft for review. Registration remains closed.",
    acknowledgements: "Registration acknowledgements",
    privacyRead: "I have read the Privacy Policy.",
    termsAccepted: "I agree to the Terms of Service.",
    privacyReadRequired: "Read the Privacy Policy and confirm that you have read it.",
    termsAcceptedRequired: "Read and agree to the Terms of Service.",
    marketing: "Marketing (optional)",
    marketingConsent: "I would like to receive HorecaMatch news, updates and promotional messages.",
  },
  nl: {
    privacy: "Privacybeleid",
    terms: "Gebruiksvoorwaarden",
    navigation: "Juridische informatie",
    back: "← Terug naar de startpagina",
    language: "Taal",
    close: "Sluiten",
    draft: "Concept ter beoordeling. Registreren kan nog niet.",
    acknowledgements: "Verklaringen voor registratie",
    privacyRead: "Ik heb het privacybeleid gelezen.",
    termsAccepted: "Ik ga akkoord met de gebruiksvoorwaarden.",
    privacyReadRequired: "Lees het privacybeleid en bevestig dat je het hebt gelezen.",
    termsAcceptedRequired: "Lees de gebruiksvoorwaarden en ga ermee akkoord.",
    marketing: "Marketing (optioneel)",
    marketingConsent: "Ik wil nieuws, updates en promotionele berichten van HorecaMatch ontvangen.",
  },
  es: {
    privacy: "Política de privacidad",
    terms: "Condiciones del servicio",
    navigation: "Información legal",
    back: "← Volver al inicio",
    language: "Idioma",
    close: "Cerrar",
    draft: "Borrador para revisión. La inscripción sigue cerrada.",
    acknowledgements: "Confirmaciones de inscripción",
    privacyRead: "He leído la Política de privacidad.",
    termsAccepted: "Acepto las Condiciones del servicio.",
    privacyReadRequired: "Lee la Política de privacidad y confirma que la has leído.",
    termsAcceptedRequired: "Lee y acepta las Condiciones del servicio.",
    marketing: "Comunicaciones promocionales (opcional)",
    marketingConsent: "Me gustaría recibir noticias, novedades y mensajes promocionales de HorecaMatch.",
  },
  pap: {
    privacy: "Polítika di privasidat",
    terms: "Kondishonnan di uso",
    navigation: "Informashon legal",
    back: "← Bèk na página prinsipal",
    language: "Idioma",
    close: "Sera",
    draft: "Borrador pa revisá. Registrashon ainda ta será.",
    acknowledgements: "Konfirmashonnan pa registrashon",
    privacyRead: "Mi a lesa e polítika di privasidat.",
    termsAccepted: "Mi ta di akuerdo ku e kondishonnan di uso.",
    privacyReadRequired: "Lesa e polítika di privasidat i konfirmá ku bo a les'é.",
    termsAcceptedRequired: "Lesa e kondishonnan di uso i konfirmá ku bo ta di akuerdo.",
    marketing: "Promoshon (opshonal)",
    marketingConsent: "Mi ke risibí notisia, aktualisashon i mensahe di promoshon di HorecaMatch.",
  },
};

function updateLegalLabels(locale) {
  const labels = legalLabels[locale];
  for (const element of document.querySelectorAll("[data-legal-label]")) {
    element.textContent = labels[element.dataset.legalLabel];
  }
  for (const nav of document.querySelectorAll("[data-legal-nav]")) {
    nav.setAttribute("aria-label", labels.navigation);
  }
}
