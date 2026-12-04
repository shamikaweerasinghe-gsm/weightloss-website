const signupDialog = document.querySelector('#signup-dialog');
const signupForm = document.querySelector('#signup-form');
const signupStatus = document.querySelector('#signup-status');
const countrySelect = document.querySelector('#signup-country');
const mobileInput = document.querySelector('#signup-mobile');
const birthdateInput = document.querySelector('#signup-birthdate');
const policyDialog = document.querySelector('#signup-policy-dialog');
let signupOpener;

// ISO 3166-1 country/territory codes. Browser-native display names keep the list readable.
const countryCodes = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
const countries = countryCodes.map(code => ({ code, name: countryNames.of(code) }));
countries.sort((a, b) => a.name.localeCompare(b.name, 'en'));
countrySelect.append(...countries.map(country => new Option(country.name, country.code)));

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
    closeMenu();
    signupDialog.showModal();
  });
});
document.querySelectorAll('[data-signup-close]').forEach(button => {
  button.addEventListener('click', () => signupDialog.close());
});
signupDialog.addEventListener('close', () => {
  const focusTarget = signupOpener?.getClientRects().length ? signupOpener : menuButton;
  focusTarget?.focus();
});

function validateName(input) {
  input.setCustomValidity(input.value && !input.value.trim() ? 'Please enter your name.' : '');
}
for (const input of signupForm.querySelectorAll('[autocomplete="given-name"], [autocomplete="family-name"]')) {
  input.addEventListener('input', () => validateName(input));
}
mobileInput.addEventListener('input', () => {
  const compact = mobileInput.value.replace(/[\s().-]/g, '');
  mobileInput.setCustomValidity(compact && !/^\+[1-9]\d{6,14}$/.test(compact)
    ? 'Enter your mobile number with a country code, for example +94 77 123 4567.' : '');
});
signupForm.addEventListener('input', () => { signupStatus.hidden = true; });

signupForm.addEventListener('submit', event => {
  event.preventDefault();
  setBirthdateLimit();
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
