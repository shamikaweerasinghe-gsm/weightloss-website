import { callingCountries, parseMobile } from './phone-number.js';

const signupDialog = document.querySelector('#signup-dialog');
const signupForm = document.querySelector('#signup-form');
const signupStatus = document.querySelector('#signup-status');
const countrySelect = document.querySelector('#signup-country');
const mobileInput = document.querySelector('#signup-mobile');
const birthdateInput = document.querySelector('#signup-birthdate');
const policyDialog = document.querySelector('#signup-policy-dialog');
let signupOpener;
const dialButton = document.querySelector('#signup-dial-code');
const dialMenu = document.querySelector('#signup-dial-menu');
const dialSearch = document.querySelector('#signup-dial-search');
const dialList = document.querySelector('#signup-dial-options');
const phoneCountry = document.querySelector('#signup-phone-country');
const internationalMobile = document.querySelector('#signup-mobile-international');
let filteredCallingCountries = callingCountries;
let activeDialIndex = 0;

// ISO 3166-1 country/territory codes. Browser-native display names keep the list readable.
const countryCodes = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
const countries = countryCodes.map(code => ({ code, name: countryNames.of(code) }));
countries.sort((a, b) => a.name.localeCompare(b.name, 'en'));
countrySelect.append(...countries.map(country => new Option(country.name, country.code)));

function validateMobile() {
  const result = parseMobile(mobileInput.value, phoneCountry.value);
  internationalMobile.value = result?.international ?? '';
  mobileInput.setCustomValidity(mobileInput.value && !result
    ? 'Enter a valid number for the selected country code. Keep the country code in the dropdown.' : '');
}

function closeDialMenu(restoreFocus = false) {
  dialMenu.hidden = true;
  dialButton.setAttribute('aria-expanded', 'false');
  dialSearch.removeAttribute('aria-activedescendant');
  if (restoreFocus) dialButton.focus();
}

function selectCallingCountry(code, restoreFocus = false) {
  const country = callingCountries.find(item => item.code === code);
  if (!country) return;
  phoneCountry.value = code;
  signupStatus.hidden = true;
  document.querySelector('#signup-dial-flag').src = `/assets/flags/${code.toLowerCase()}.svg`;
  document.querySelector('#signup-dial-prefix').textContent = country.prefix;
  dialButton.setAttribute('aria-label', `Country code, ${country.name} (${country.prefix})`);
  validateMobile();
  closeDialMenu(restoreFocus);
}

function setActiveDialOption(index) {
  if (!filteredCallingCountries.length) {
    dialSearch.removeAttribute('aria-activedescendant');
    return;
  }
  activeDialIndex = (index + filteredCallingCountries.length) % filteredCallingCountries.length;
  const option = dialList.children[activeDialIndex];
  for (const item of dialList.children) item.classList.toggle('is-active', item === option);
  dialSearch.setAttribute('aria-activedescendant', option.id);
  option.scrollIntoView({ block: 'nearest' });
}

function renderCallingCountries() {
  const search = dialSearch.value.trim().toLowerCase();
  filteredCallingCountries = callingCountries.filter(country =>
    `${country.name} ${country.code} ${country.prefix}`.toLowerCase().includes(search));
  dialList.replaceChildren(...filteredCallingCountries.map(country => {
    const option = document.createElement('li');
    option.id = `dial-option-${country.code}`;
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(country.code === phoneCountry.value));
    const flag = document.createElement('img');
    flag.src = `/assets/flags/${country.code.toLowerCase()}.svg`;
    flag.alt = '';
    flag.width = 24;
    flag.height = 18;
    flag.loading = 'lazy';
    const name = document.createElement('span');
    name.textContent = country.name;
    const prefix = document.createElement('span');
    prefix.className = 'dial-option-prefix';
    prefix.textContent = country.prefix;
    option.append(flag, name, prefix);
    option.addEventListener('click', () => selectCallingCountry(country.code, true));
    return option;
  }));
  document.querySelector('#signup-dial-empty').hidden = filteredCallingCountries.length !== 0;
  setActiveDialOption(0);
}

function openDialMenu() {
  dialMenu.hidden = false;
  dialButton.setAttribute('aria-expanded', 'true');
  dialSearch.value = '';
  renderCallingCountries();
  dialSearch.focus({ preventScroll: true });
}

dialButton.addEventListener('click', () => dialMenu.hidden ? openDialMenu() : closeDialMenu());
dialButton.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    openDialMenu();
  }
});
dialSearch.addEventListener('input', renderCallingCountries);
dialSearch.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    setActiveDialOption(activeDialIndex + (event.key === 'ArrowDown' ? 1 : -1));
  } else if (event.key === 'Enter') {
    event.preventDefault();
    const selected = filteredCallingCountries[activeDialIndex];
    if (selected) selectCallingCountry(selected.code, true);
  } else if (event.key === 'Tab') {
    closeDialMenu();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !dialMenu.hidden) {
    event.preventDefault();
    event.stopPropagation();
    closeDialMenu(true);
  }
}, true);
document.addEventListener('click', event => {
  if (!event.target.closest('.phone-field')) closeDialMenu();
});
countrySelect.addEventListener('change', () => selectCallingCountry(countrySelect.value));

function setBirthdateLimit() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  birthdateInput.max = `${year}-${month}-${day}`;
}

document.querySelectorAll('[data-signup-open]').forEach(button => {
  button.addEventListener('click', () => {
    signupOpener = button;
    setBirthdateLimit();
    signupStatus.hidden = true;
    signupStatus.textContent = '';
    document.querySelector('#main-nav').classList.remove('is-open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    signupDialog.showModal();
  });
});
document.querySelectorAll('[data-signup-close]').forEach(button => {
  button.addEventListener('click', () => signupDialog.close());
});
signupDialog.addEventListener('close', () => {
  closeDialMenu();
  const focusTarget = signupOpener?.getClientRects().length ? signupOpener : document.querySelector('.menu-toggle');
  focusTarget?.focus();
});

function validateName(input) {
  input.setCustomValidity(input.value && !input.value.trim() ? 'Please enter your name.' : '');
}
for (const input of signupForm.querySelectorAll('[autocomplete="given-name"], [autocomplete="family-name"]')) {
  input.addEventListener('input', () => validateName(input));
}
mobileInput.addEventListener('input', validateMobile);
signupForm.addEventListener('input', () => { signupStatus.hidden = true; });

signupForm.addEventListener('submit', event => {
  event.preventDefault();
  setBirthdateLimit();
  validateMobile();
  if (!signupForm.reportValidity()) return;
  // Preview only: no request, browser storage, analytics event, or account creation.
  signupStatus.textContent = 'Your form is complete. This is a preview: no account has been created and your details have not been saved or sent.';
  signupStatus.hidden = false;
  signupStatus.focus();
});

const policyCopy = {
  terms: {
    title: 'Terms & Conditions',
    body: 'The final Terms & Conditions have not been published yet. This signup window is a preview, and checking its agreement box does not create a registration. Registration will open after the final terms are available to read.'
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'A signup Privacy Policy is still being prepared. This preview does not send or save the information you enter. Before live registration opens, the policy will explain how registration details are used, stored, and managed.'
  }
};
document.querySelectorAll('[data-policy]').forEach(button => {
  button.addEventListener('click', () => {
    const policy = policyCopy[button.dataset.policy];
    document.querySelector('#signup-policy-title').textContent = policy.title;
    document.querySelector('#signup-policy-body').textContent = policy.body;
    policyDialog.showModal();
  });
});
document.querySelectorAll('[data-policy-close]').forEach(button => {
  button.addEventListener('click', () => policyDialog.close());
});
