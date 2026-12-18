"use strict";

const sharedOptions = {
  positions: ["chef_cook", "sushi_chef", "kitchen_assistant", "dishwasher", "waiter", "bartender", "barista", "runner", "cashier", "host", "restaurant_manager", "supervisor", "housekeeping", "other"],
  communicationLanguage: ["en", "nl", "es", "pap"],
};

const jobSeekerPreview = {
  fields: [
    "firstName", "lastName", "whatsapp", "email", "positions",
    "experience", "availability", "employmentStatus", "communicationLanguage",
  ],
  options: {
    experience: ["none", "under_1_year", "1_to_3_years", "3_to_5_years", "over_5_years"],
    availability: ["immediately", "within_2_weeks", "within_1_month", "flexible"],
    employmentStatus: ["actively_looking", "employed_open", "unavailable"],
  },
};

const preview = typeof employerPreview === "undefined" ? jobSeekerPreview : employerPreview;
const optionValues = { ...sharedOptions, ...preview.options };
const language = document.querySelector("#language");
const form = document.querySelector("#registration-preview");
const feedback = form.querySelector(".preview-feedback");
const localTestMode = location.origin === "http://127.0.0.1:8080" &&
  new URLSearchParams(location.search).get("local-testing") === "1";
const localMessages = {
  en: { submit: "Submit local test intake", sending: "Submitting synthetic test intake…", accepted: "Synthetic test intake accepted. Verification is the next step.", invalid: "The test API rejected this intake. Check the required fields and policy acknowledgements.", limited: "Too many test requests. Wait and try again.", unavailable: "Local registration API is unavailable. No information was saved in this page.", failed: "The local request could not be confirmed. Retry safely or check the local API." },
  nl: { submit: "Lokale testinschrijving verzenden", sending: "Synthetische testinschrijving wordt verzonden…", accepted: "Synthetische testinschrijving ontvangen. Verificatie volgt hierna.", invalid: "De test-API heeft deze inschrijving afgewezen. Controleer verplichte velden en beleidsbevestigingen.", limited: "Te veel testverzoeken. Wacht en probeer opnieuw.", unavailable: "De lokale registratie-API is niet beschikbaar. Deze pagina heeft geen gegevens opgeslagen.", failed: "Het lokale verzoek kon niet worden bevestigd. Probeer veilig opnieuw of controleer de lokale API." },
  es: { submit: "Enviar inscripción de prueba local", sending: "Enviando inscripción sintética de prueba…", accepted: "Inscripción sintética aceptada. La verificación es el siguiente paso.", invalid: "La API de prueba rechazó la inscripción. Revisa los campos obligatorios y las confirmaciones.", limited: "Demasiadas solicitudes de prueba. Espera e inténtalo de nuevo.", unavailable: "La API local no está disponible. Esta página no guardó información.", failed: "No se pudo confirmar la solicitud local. Reintenta de forma segura o revisa la API local." },
  pap: { submit: "Manda inskripshon di prueba lokal", sending: "Ta manda inskripshon sintétiko di prueba…", accepted: "Inskripshon sintétiko a wordu aseptá. Verifikashon ta e siguiente paso.", invalid: "E API di prueba a rechasá e inskripshon. Kontrolá e kampunan i konfirmashonnan obligatorio.", limited: "Tin hopi petishon di prueba. Warda i purba atrobe.", unavailable: "E API lokal no ta disponibel. E página aki no a warda informashon.", failed: "No por a konfirmá e petishon lokal. Purba di nobo òf kontrolá e API lokal." },
};
const verificationCopy = {
  en: { title: "Verify your contact", whatsapp: "Enter the code sent to your WhatsApp number.", email: "Enter the code sent to your email address.", label: "Six-digit verification code", verify: "Verify code", resend: "Resend code", show: "Show synthetic test code", code: "Synthetic test code (local only):", verified: "Contact verified. Account activation is not part of this demo.", bad: "That code is invalid or expired. Check it and try again.", expired: "This code has expired. Request another code.", failed: "The test code could not be issued. Wait and try again.", wait: "Resend available in {seconds} seconds.", checking: "Checking code…" },
  nl: { title: "Verifieer je contactgegevens", whatsapp: "Vul de code in die naar WhatsApp is gestuurd.", email: "Vul de code in die naar je e-mailadres is gestuurd.", label: "Verificatiecode van zes cijfers", verify: "Code verifiëren", resend: "Code opnieuw sturen", show: "Synthetische testcode tonen", code: "Synthetische testcode (alleen lokaal):", verified: "Contact geverifieerd. Accountactivering valt buiten deze demo.", bad: "Deze code is ongeldig of verlopen. Controleer de code en probeer opnieuw.", expired: "Deze code is verlopen. Vraag een nieuwe code aan.", failed: "Testcode kon niet worden uitgegeven. Wacht en probeer opnieuw.", wait: "Nieuwe code beschikbaar over {seconds} seconden.", checking: "Code controleren…" },
  es: { title: "Verifica tu contacto", whatsapp: "Escribe el código enviado a tu WhatsApp.", email: "Escribe el código enviado a tu correo electrónico.", label: "Código de verificación de seis dígitos", verify: "Verificar código", resend: "Reenviar código", show: "Mostrar código sintético de prueba", code: "Código sintético (solo local):", verified: "Contacto verificado. La activación de cuenta no forma parte de esta demostración.", bad: "El código no es válido o ha caducado. Revísalo e inténtalo de nuevo.", expired: "El código ha caducado. Solicita otro código.", failed: "No se pudo emitir el código. Espera e inténtalo de nuevo.", wait: "Podrás pedir otro código en {seconds} segundos.", checking: "Comprobando el código…" },
  pap: { title: "Verifiká bo kontakto", whatsapp: "Skibi e kódigo ku a bai na bo WhatsApp.", email: "Skibi e kódigo ku a bai na bo email.", label: "Kódigo di verifikashon di seis sifra", verify: "Verifiká kódigo", resend: "Manda kódigo atrobe", show: "Mustra kódigo sintétiko di prueba", code: "Kódigo sintétiko (solamente lokal):", verified: "Kontakto verifiká. Aktivashon di kuenta no ta parti di e demo aki.", bad: "E kódigo no ta válido òf a kaduká. Kontrol'é i purba atrobe.", expired: "E kódigo a kaduká. Pidi un otro kódigo.", failed: "No por a emití e kódigo. Warda i purba atrobe.", wait: "Bo por pidi un otro kódigo den {seconds} sekònde.", checking: "Ta kontrolá e kódigo…" },
};
const continuationCopy = {
  en: { emailTitle: "Verify your account email", emailPrompt: "Enter the email address for your account.", sendEmail: "Send verification code", passwordTitle: "Create your password", password: "Password (at least 15 characters)", confirmPassword: "Confirm password", createAccount: "Create account", mismatch: "Passwords do not match.", passwordShort: "Use at least 15 characters.", claimFailed: "The account could not be created. Check your connection and try again.", created: "Your pending account was created successfully.", signin: "Continue to sign in" },
  nl: { emailTitle: "Verifieer je account-e-mailadres", emailPrompt: "Vul het e-mailadres voor je account in.", sendEmail: "Verificatiecode verzenden", passwordTitle: "Maak je wachtwoord aan", password: "Wachtwoord (minimaal 15 tekens)", confirmPassword: "Bevestig wachtwoord", createAccount: "Account aanmaken", mismatch: "De wachtwoorden komen niet overeen.", passwordShort: "Gebruik minimaal 15 tekens.", claimFailed: "Het account kon niet worden aangemaakt. Controleer je verbinding en probeer opnieuw.", created: "Je account in afwachting is aangemaakt.", signin: "Verder naar inloggen" },
  es: { emailTitle: "Verifica el correo de tu cuenta", emailPrompt: "Introduce el correo electrónico de tu cuenta.", sendEmail: "Enviar código de verificación", passwordTitle: "Crea tu contraseña", password: "Contraseña (al menos 15 caracteres)", confirmPassword: "Confirma la contraseña", createAccount: "Crear cuenta", mismatch: "Las contraseñas no coinciden.", passwordShort: "Usa al menos 15 caracteres.", claimFailed: "No se pudo crear la cuenta. Comprueba la conexión e inténtalo de nuevo.", created: "Tu cuenta pendiente se creó correctamente.", signin: "Continuar para iniciar sesión" },
  pap: { emailTitle: "Verifiká email di bo kuenta", emailPrompt: "Yena e email pa bo kuenta.", sendEmail: "Manda kódigo di verifikashon", passwordTitle: "Krea bo password", password: "Password (mínimo 15 karakter)", confirmPassword: "Konfirmá password", createAccount: "Krea kuenta", mismatch: "E passwordnan no ta meskos.", passwordShort: "Usa mínimo 15 karakter.", claimFailed: "No por a krea e kuenta. Kontrolá bo konekshon i purba atrobe.", created: "Bo kuenta pendiente a wordu kreá ku éksito.", signin: "Sigui pa drenta" },
};
let localSubmitButton;
let verificationPanel;
let verificationInput;
let verificationMessage;
let verificationCodeDisplay;
let resendButton;
let localIdempotencyKey;
let pendingIntakeCredential;
let pendingChallengeId;
let challengeExpiresAt;
let resendAvailableAt;
let resendTimer;
let activePurpose = "intake";
let pendingAccountEmail;
let pendingDisplayName;
let pendingMarketingOptIn = false;
let continuationPanel;
let emailInput;
let passwordInput;
let passwordConfirmation;
let continuationMessage;
const fields = [...preview.fields, "privacyRead", "termsAccepted"].map((id) => document.getElementById(id));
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

const customPosition = document.getElementById("customPosition");

function syncCustomPosition() {
  if (!customPosition) return;
  const selected = positionInputs.some(
    input => input.value === "other" && input.checked
  );
  document.getElementById("custom-position-field").hidden = !selected;
  customPosition.disabled = !selected;
  customPosition.required = selected;
  if (!selected) {
    customPosition.value = "";
    showFieldError(customPosition, "");
  }
}

for (const input of positionInputs) {
  input.addEventListener("change", syncCustomPosition);
}

function currentCopy() {
  const base = registrationCopy[language.value];
  const overrides = preview.copy?.[language.value];
  return overrides
    ? { ...base, ...overrides, options: { ...base.options, ...overrides.options } }
    : base;
}

function isWebsiteAddress(value) {
  if (!/^https?:\/\/[^/\s?#\\][^\s\\]*$/i.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

function fieldError(field) {
  switch (field.id) {
    case "companyName":
    case "location":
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
      if (field.required && !field.value.trim()) return "emailRequired";
      return field.validity.typeMismatch ? "emailInvalid" : "";
    case "website":
      return !field.value || isWebsiteAddress(field.value) ? "" : "websiteInvalid";
    case "privacyRead":
    case "termsAccepted":
      return field.checked ? "" : field.id + "Required";
    case "customPosition":
      return field.disabled || field.value.trim()
        ? "" : "customPositionRequired";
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
    if (field.id === "whatsapp" || field.id === "website") descriptions.push(field.id + "-hint");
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
  error.textContent = key ? currentCopy()[key] ?? legalLabels[language.value][key] : "";
  error.hidden = !key;
}

function showFeedback(key) {
  feedbackKey = key;
  feedback.textContent = key ? currentCopy()[key] : "";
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
  return !firstInvalid;
}

function updateLanguage() {
  const copy = currentCopy();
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
  if (localSubmitButton) localSubmitButton.textContent = localMessages[language.value].submit;
  if (verificationPanel) {
    const copy = verificationCopy[language.value];
    verificationPanel.querySelector("h2").textContent = copy.title;
    verificationPanel.querySelector("label").textContent = copy.label;
    verificationPanel.querySelector("#local-verify-code").textContent = copy.verify;
    verificationPanel.querySelector("#local-resend-code").textContent = copy.resend;
    verificationPanel.querySelector("#local-show-code").textContent = copy.show;
    if (emailInput) {
      const continuation = continuationCopy[language.value];
      emailInput.setAttribute("aria-label", continuation.emailPrompt);
      verificationPanel.querySelector("#local-email-title").textContent = continuation.emailTitle;
      verificationPanel.querySelector("#local-email-prompt").textContent = continuation.emailPrompt;
      verificationPanel.querySelector("#local-email-label").textContent = continuation.emailPrompt;
      verificationPanel.querySelector("#local-send-email").textContent = continuation.sendEmail;
      verificationPanel.querySelector("#local-password-title").textContent = continuation.passwordTitle;
      passwordInput.setAttribute("aria-label", continuation.password);
      passwordConfirmation.setAttribute("aria-label", continuation.confirmPassword);
      verificationPanel.querySelector("#local-password-label").textContent = continuation.password;
      verificationPanel.querySelector("#local-password-confirm-label").textContent = continuation.confirmPassword;
      verificationPanel.querySelector("#local-create-account").textContent = continuation.createAccount;
      if (continuationMessage.dataset.key) continuationMessage.textContent = continuation[continuationMessage.dataset.key];
      const signIn = verificationPanel.querySelector("#local-signin");
      if (!signIn.hidden) signIn.textContent = continuation.signin;
    }
    if (pendingChallengeId) verificationMessage.textContent = (activePurpose === "account_email" || preview.fields.includes("companyName")) ? copy.email : copy.whatsapp;
  }
}

function localIntakePayload() {
  const value = (id) => document.getElementById(id)?.value ?? "";
  const marketingOptIn = document.getElementById("marketingConsent")?.checked === true;
  const common = {
    role: typeof employerPreview === "undefined" ? "job_seeker" : "employer",
    first_name: value("firstName"),
    last_name: value("lastName"),
    whatsapp: value("whatsapp"),
    email: value("email").trim() || null,
    positions: positionInputs.filter((input) => input.checked).map((input) => input.value),
    communication_language: value("communicationLanguage"),
    privacy_policy_version: "test-privacy",
    terms_version: "test-terms",
    privacy_acknowledged: document.getElementById("privacyRead").checked,
    terms_accepted: document.getElementById("termsAccepted").checked,
    consent_language: language.value,
    marketing_opt_in: marketingOptIn,
    marketing_wording_version: marketingOptIn ? "test-marketing" : null,
  };
  if (common.role === "job_seeker") {
    common.experience = value("experience");
    common.availability = value("availability");
    common.employment_status = value("employmentStatus");
  } else {
    if (common.positions.includes("other")) {
      common.custom_position = value("customPosition").trim();
    }
    common.company_name = value("companyName");
    common.business_type = value("businessType");
    common.location = value("location");
    common.employee_count = value("employeeCount");
    common.urgency = value("urgency");
    common.website = value("website").trim() || null;
  }
  return common;
}

async function submitLocalIntake() {
  if (!checkPreview()) return;
  const messages = localMessages[language.value];
  localSubmitButton.disabled = true;
  showFeedback("sending");
  feedback.textContent = messages.sending;
  localIdempotencyKey ??= crypto.randomUUID();
  const intakePayload = localIntakePayload();
  pendingAccountEmail = intakePayload.email;
  pendingDisplayName = `${intakePayload.first_name} ${intakePayload.last_name}`.trim();
  pendingMarketingOptIn = intakePayload.marketing_opt_in === true;
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/pre-registrations", {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      headers: { "Content-Type": "application/json", "Idempotency-Key": localIdempotencyKey },
      body: JSON.stringify(intakePayload),
    });
    if (response.status === 202) {
      const result = await response.json();
      if (typeof result.intake_credential !== "string" || result.next_action !== "await_verification") {
        throw new Error("unavailable");
      }
      pendingIntakeCredential = result.intake_credential;
      localIdempotencyKey = undefined;
      feedback.textContent = messages.accepted;
      form.hidden = true;
      buildVerificationPanel();
      await issueLocalChallenge();
    } else if (response.status === 429) {
      feedback.textContent = messages.limited;
    } else if (response.status === 422 || response.status === 413) {
      feedback.textContent = messages.invalid;
    } else {
      feedback.textContent = response.status === 404 || response.status === 503
        ? messages.unavailable : messages.failed;
    }
  } catch {
    feedback.textContent = messages.failed;
  } finally {
    localSubmitButton.disabled = false;
  }
}

function buildVerificationPanel() {
  verificationPanel = document.createElement("section");
  verificationPanel.setAttribute("aria-live", "polite");
  verificationPanel.innerHTML = '<h2></h2><p id="local-verification-message"></p><label for="local-verification-input"></label><input id="local-verification-input" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}"><button id="local-verify-code" type="button"></button><button id="local-resend-code" type="button"></button><button id="local-show-code" type="button"></button><p id="local-synthetic-code" aria-live="polite"></p><section id="local-email-entry" hidden><h3 id="local-email-title"></h3><p id="local-email-prompt"></p><label id="local-email-label" for="local-account-email"></label><input id="local-account-email" type="email" autocomplete="email"><button id="local-send-email" type="button"></button></section><section id="local-password-entry" hidden><h3 id="local-password-title"></h3><label id="local-password-label" for="local-account-password"></label><input id="local-account-password" type="password" autocomplete="new-password" minlength="15" maxlength="128"><label id="local-password-confirm-label" for="local-account-password-confirm"></label><input id="local-account-password-confirm" type="password" autocomplete="new-password" maxlength="128"><button id="local-create-account" type="button"></button></section><p id="local-continuation-message" aria-live="polite"></p><a id="local-signin" href="index.html" hidden></a>';
  form.after(verificationPanel);
  verificationInput = verificationPanel.querySelector("#local-verification-input");
  verificationMessage = verificationPanel.querySelector("#local-verification-message");
  verificationCodeDisplay = verificationPanel.querySelector("#local-synthetic-code");
  resendButton = verificationPanel.querySelector("#local-resend-code");
  continuationPanel = verificationPanel;
  emailInput = verificationPanel.querySelector("#local-account-email");
  passwordInput = verificationPanel.querySelector("#local-account-password");
  passwordConfirmation = verificationPanel.querySelector("#local-account-password-confirm");
  continuationMessage = verificationPanel.querySelector("#local-continuation-message");
  verificationPanel.querySelector("#local-verify-code").addEventListener("click", confirmLocalChallenge);
  resendButton.addEventListener("click", issueLocalChallenge);
  verificationPanel.querySelector("#local-show-code").addEventListener("click", revealSyntheticCode);
  verificationPanel.querySelector("#local-send-email").addEventListener("click", enrollAccountEmail);
  verificationPanel.querySelector("#local-create-account").addEventListener("click", claimLocalAccount);
  updateLanguage();
}

async function issueLocalChallenge() {
  if (!pendingIntakeCredential) return;
  const response = await fetch("http://127.0.0.1:8000/api/v1/pre-registrations/verification-challenges", {
    method: "POST", mode: "cors", credentials: "omit", cache: "no-store", redirect: "error",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${pendingIntakeCredential}` },
    body: JSON.stringify({ purpose: activePurpose }),
  }).catch(() => null);
  const copy = verificationCopy[language.value];
  if (!response || response.status !== 202) {
    verificationMessage.textContent = response?.status === 429 ? copy.wait.replace("{seconds}", "60") : copy.failed;
    return;
  }
  const result = await response.json();
  if (!result.challenge_id || !result.expires_at) {
    verificationMessage.textContent = copy.failed;
    return;
  }
  pendingChallengeId = result.challenge_id;
  challengeExpiresAt = Date.parse(result.expires_at);
  resendAvailableAt = Date.now() + 60000;
  verificationMessage.textContent = (activePurpose === "account_email" || preview.fields.includes("companyName")) ? copy.email : copy.whatsapp;
  verificationCodeDisplay.textContent = "";
  verificationInput.value = "";
  updateResendCountdown();
  clearInterval(resendTimer);
  resendTimer = setInterval(updateResendCountdown, 1000);
}

function updateResendCountdown() {
  if (!resendButton || !pendingChallengeId) return;
  const seconds = Math.max(0, Math.ceil((resendAvailableAt - Date.now()) / 1000));
  resendButton.disabled = seconds > 0;
  verificationPanel.querySelector("#local-show-code").disabled = Date.now() >= challengeExpiresAt;
  verificationMessage.textContent = seconds > 0
    ? verificationCopy[language.value].wait.replace("{seconds}", String(seconds))
    : Date.now() >= challengeExpiresAt ? verificationCopy[language.value].expired
      : ((activePurpose === "account_email" || preview.fields.includes("companyName")) ? verificationCopy[language.value].email : verificationCopy[language.value].whatsapp);
}

async function revealSyntheticCode() {
  if (!pendingIntakeCredential || !pendingChallengeId) return;
  if (!challengeExpiresAt || Date.now() >= challengeExpiresAt) {
    verificationMessage.textContent = verificationCopy[language.value].expired;
    updateResendCountdown();
    return;
  }
  const response = await fetch("http://127.0.0.1:8000/api/v1/local-test/verification-code", {
    method: "POST", mode: "cors", credentials: "omit", cache: "no-store", redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential: pendingIntakeCredential, challenge_id: pendingChallengeId, purpose: activePurpose }),
  }).catch(() => null);
  if (!response || !response.ok) {
    verificationMessage.textContent = verificationCopy[language.value].failed;
    return;
  }
  const result = await response.json();
  if (!/^[0-9]{6}$/.test(result.code ?? "")) {
    verificationMessage.textContent = verificationCopy[language.value].failed;
    return;
  }
  verificationCodeDisplay.textContent = `${verificationCopy[language.value].code} ${result.code}`;
}

async function confirmLocalChallenge() {
  if (!pendingIntakeCredential || !pendingChallengeId) return;
  if (Date.now() >= challengeExpiresAt) {
    verificationMessage.textContent = verificationCopy[language.value].expired;
    return;
  }
  verificationMessage.textContent = verificationCopy[language.value].checking;
  const response = await fetch(`http://127.0.0.1:8000/api/v1/pre-registrations/verification-challenges/${pendingChallengeId}/confirm`, {
    method: "POST", mode: "cors", credentials: "omit", cache: "no-store", redirect: "error",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${pendingIntakeCredential}` },
    body: JSON.stringify({ purpose: activePurpose, code: verificationInput.value }),
  }).catch(() => null);
  const copy = verificationCopy[language.value];
  if (response?.status === 202) {
    clearInterval(resendTimer);
    if (activePurpose === "intake" && !preview.fields.includes("companyName")) {
      activePurpose = "account_email";
      pendingChallengeId = undefined;
      verificationCodeDisplay.textContent = "";
      verificationInput.value = "";
      if (pendingAccountEmail) {
        await issueLocalChallenge();
      } else {
        setCodeControlsVisible(false);
        verificationPanel.querySelector("#local-email-entry").hidden = false;
        continuationMessage.textContent = "";
      }
    } else if (activePurpose === "account_email") {
      setCodeControlsVisible(false);
      verificationPanel.querySelector("#local-password-entry").hidden = false;
      continuationMessage.textContent = "";
      passwordInput.focus();
    } else {
      verificationMessage.textContent = copy.verified;
      verificationInput.disabled = true;
      verificationPanel.querySelector("#local-verify-code").disabled = true;
      resendButton.disabled = true;
      verificationPanel.querySelector("#local-show-code").disabled = true;
    }
  } else if (response?.status === 403 || Date.now() >= challengeExpiresAt) {
    verificationMessage.textContent = Date.now() >= challengeExpiresAt ? copy.expired : copy.bad;
  } else {
    verificationMessage.textContent = copy.failed;
  }
}

function setCodeControlsVisible(visible) {
  verificationPanel.querySelector('label[for="local-verification-input"]').hidden = !visible;
  for (const id of ["local-verification-input", "local-verify-code", "local-resend-code", "local-show-code", "local-synthetic-code"]) {
    verificationPanel.querySelector(`#${id}`).hidden = !visible;
  }
}

async function enrollAccountEmail() {
  const candidate = emailInput.value.trim();
  if (!emailInput.validity.valid || !candidate || candidate.length > 254) {
    emailInput.focus();
    return;
  }
  const button = verificationPanel.querySelector("#local-send-email");
  button.disabled = true;
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/pre-registrations/account-email", {
      method: "PUT", mode: "cors", credentials: "omit", cache: "no-store", redirect: "error",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${pendingIntakeCredential}` },
      body: JSON.stringify({ email: candidate }),
    });
    if (response.status !== 204) throw new Error("email enrollment rejected");
    pendingAccountEmail = candidate;
    verificationPanel.querySelector("#local-email-entry").hidden = true;
    setCodeControlsVisible(true);
    await issueLocalChallenge();
  } catch {
    continuationMessage.dataset.key = "claimFailed";
    continuationMessage.textContent = continuationCopy[language.value].claimFailed;
  } finally {
    button.disabled = false;
  }
}

async function claimLocalAccount() {
  const password = passwordInput.value;
  if (password.length < 15) {
    continuationMessage.dataset.key = "passwordShort";
    continuationMessage.textContent = continuationCopy[language.value].passwordShort;
    passwordInput.focus();
    return;
  }
  if (password !== passwordConfirmation.value) {
    continuationMessage.dataset.key = "mismatch";
    continuationMessage.textContent = continuationCopy[language.value].mismatch;
    passwordConfirmation.focus();
    return;
  }
  const button = verificationPanel.querySelector("#local-create-account");
  button.disabled = true;
  try {
    const body = { password, display_name: pendingDisplayName, marketing_opt_in: pendingMarketingOptIn };
    if (pendingMarketingOptIn) body.marketing_wording_version = "test-marketing";
    const response = await fetch("http://127.0.0.1:8000/api/v1/pre-registrations/claim", {
      method: "POST", mode: "cors", credentials: "omit", cache: "no-store", redirect: "error",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${pendingIntakeCredential}`, "Idempotency-Key": crypto.randomUUID() },
      body: JSON.stringify(body),
    });
    if (response.status !== 204) throw new Error("claim rejected");
    pendingIntakeCredential = undefined;
    passwordInput.value = "";
    passwordConfirmation.value = "";
    verificationPanel.querySelector("#local-password-entry").hidden = true;
    const completion = continuationCopy[language.value];
    continuationMessage.dataset.key = "created";
    continuationMessage.textContent = completion.created;
    const signIn = verificationPanel.querySelector("#local-signin");
    signIn.textContent = completion.signin;
    signIn.hidden = false;
  } catch {
    continuationMessage.dataset.key = "claimFailed";
    continuationMessage.textContent = continuationCopy[language.value].claimFailed;
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkPreview();
});
form.querySelector("#check-preview").addEventListener("click", checkPreview);
if (localTestMode) {
  localSubmitButton = document.createElement("button");
  localSubmitButton.type = "button";
  localSubmitButton.textContent = localMessages[language.value].submit;
  localSubmitButton.addEventListener("click", submitLocalIntake);
  form.querySelector("#check-preview").after(localSubmitButton);
}
form.addEventListener("input", (event) => {
  const control = event.target;
  const field = positionInputs.includes(control) ? document.getElementById("positions") : control;
  if (control.hasAttribute("aria-invalid")) showFieldError(field, fieldError(field));
  showFeedback("");
});
window.addEventListener("pagehide", () => {
  pendingIntakeCredential = undefined;
  pendingAccountEmail = undefined;
  pendingDisplayName = undefined;
  if (passwordInput) passwordInput.value = "";
  if (passwordConfirmation) passwordConfirmation.value = "";
  if (emailInput) emailInput.value = "";
  form.reset();
  syncCustomPosition();
  for (const field of fields) showFieldError(field, "");
  showFeedback("");
});

initializeLanguage(language, updateLanguage);
form.hidden = false;
