# HorecaMatch website

Pre-launch landing page for HorecaMatch, a hospitality recruitment platform coming to Curaçao. The site uses plain HTML, CSS, and JavaScript and is intended for GitHub Pages at `https://horecamatch.online`.

## Local preview

Open `index.html` directly in a browser, or run this command from the repository root with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/>. No installation or build is required for the site. Press Ctrl+C in the terminal to stop the preview server.

## Languages and pre-launch actions

English is the default. The language selector supports English, Nederlands,
Español, and Papiamentu. The site passes only the language code in the
`lang` query parameter when moving between pages.

**Find a Job** opens `register.html`, a preview of the free job seeker
pre-registration form. Registration is closed. Use sample details and
**Check sample entries** to exercise local validation. Enter a first name, last
name, and WhatsApp number, select at least one position, and complete all four
preference menus. Email is optional.
The phone field starts at `+599` and accepts another country code. The preview
checks for a leading `+` and 7–15 digits after removing common separators.
It cannot confirm country-specific numbering rules or WhatsApp ownership.
Email uses HTML5 email syntax validation.

**Find Staff** opens `employer.html`, a free, no-obligation preview. All fields
except the company website are required, including at least one position. The
website field accepts absolute HTTP or HTTPS addresses with a hostname and
checks syntax locally. Email and WhatsApp use the same format checks as the job
seeker preview. Both previews share the logo, layout, position categories,
language navigation, and validation engine.

## Branding

The approved HorecaMatch branding reference is in
`assets/images/branding-reference.webp`. The pages use the existing navy and
orange palette and serve the emblem, favicon, and landing photo locally.

## Privacy

Preview entries exist only in the current form. The controls have no submission
names, the preview button only validates, and the page blocks form submissions
and script network connections with Content Security Policy. Preview values and
validation state are cleared on page exit. There is no API integration, analytics,
application logging, cookies, or browser storage. GitHub Pages handles normal
page and asset requests.

## Step 003 acceptance testing

Manual acceptance checks passed:

- Desktop and 440 px mobile visual reviews, including the registration logo.
- Visual review in English, Dutch, Spanish, and Papiamentu.
- Valid preview entries, plus validation messages and focus for invalid entries.
- Network inspection showed no requests when checking entries.
- Local storage, session storage, and cookies were empty. No IndexedDB database was observed.

Registration remains disabled. The preview has no backend integration and
collects no personal data. Full accessibility testing, additional real-device
testing, and a final Papiamentu language review remain pending before launch.

## Future job seeker registration payload

Proposed JSON shape for a future API. This preview does not assemble or send it.

```json
{
  "firstName": "Sample",
  "lastName": "Applicant",
  "whatsapp": "+12025550101",
  "email": null,
  "positions": ["chef_cook", "sushi_chef"],
  "experience": "1_to_3_years",
  "availability": "within_2_weeks",
  "employmentStatus": "actively_looking",
  "communicationLanguage": "pap"
}
```

Names are trimmed, and the phone is represented as `+` followed by digits.
Use `null` for blank email. Include at least one position and a value for each
of the four single-choice preferences. The option maps in
`assets/js/registration.js` lists every proposed enum value. These values are
independent of the displayed language. The contact language is chosen separately
from the interface language. Keep public submission disabled until privacy,
consent, and secure API integration are ready.

## Step 004 acceptance testing

Manual acceptance checks passed:

- Desktop and 440 px mobile layouts.
- Valid and invalid form previews, including required-field validation and focus on the first invalid field.
- English, Dutch, Spanish, and Papiamentu.
- Network inspection showed no requests during form validation.
- Local storage, session storage, IndexedDB, and cookies remained empty.

Employer registration remains disabled. The preview has no backend integration
and collects no personal data. The Content Security Policy retains
`connect-src 'none'` and `form-action 'none'`.

Before launch, complete a full accessibility review, including keyboard and
screen-reader testing, test on additional real devices, and complete the final
language review, with particular attention to Papiamentu.

## Future employer registration payload

Proposed JSON shape for a future API. The preview neither builds this payload
nor connects to an API.

```json
{
  "companyName": "Sample Hospitality",
  "businessType": "restaurant",
  "firstName": "Sample",
  "lastName": "Contact",
  "whatsapp": "+12025550101",
  "email": "contact@example.com",
  "location": "Willemstad",
  "employeeCount": "6_to_10",
  "positions": ["chef_cook", "waiter"],
  "urgency": "within_2_weeks",
  "communicationLanguage": "en",
  "website": null
}
```

Trim free-text fields and normalize the phone to `+` followed by digits. Use
`null` for an omitted website. Send at least one position. The employer option
values are defined in `assets/js/employer-copy.js`, with shared position and
language values in `assets/js/registration.js`. These identifiers are independent
of the interface language. The employer preview has no payment or credit flows.
Registration remains disabled pending privacy, consent, and secure API integration.

## Deployment

The GitHub Pages source is the repository root on `main`. The `CNAME` file sets the custom domain to `horecamatch.online`. Check the repository's **Actions** tab for the Pages deployment result after pushing to `main`.
