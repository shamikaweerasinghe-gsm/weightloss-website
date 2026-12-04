import { getCountries, getCountryCallingCode, parsePhoneNumberFromString } from 'libphonenumber-js/min';

const displayNames = new Intl.DisplayNames(['en'], { type: 'region' });
export const callingCountries = getCountries().map(code => ({
  code,
  name: displayNames.of(code),
  prefix: `+${getCountryCallingCode(code)}`
})).sort((a, b) => a.name.localeCompare(b.name, 'en'));

export function parseMobile(value, country) {
  if (!/^[0-9\s().-]+$/.test(value)) return null;
  const number = parsePhoneNumberFromString(value, country);
  if (!number?.isPossible() || number.countryCallingCode !== getCountryCallingCode(country)) return null;
  return { international: number.number, national: number.nationalNumber };
}
