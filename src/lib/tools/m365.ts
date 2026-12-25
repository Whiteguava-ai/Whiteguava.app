/** Microsoft's public list prices, per user per month, paid yearly, before tax. Read from microsoft.com on 25 December 2026. */
export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';
export const CURRENCIES: Record<Currency, { locale: string; where: string }> = {
  USD: { locale: 'en-US', where: 'the United States' },
  EUR: { locale: 'en-IE', where: 'Ireland (euro)' },
  GBP: { locale: 'en-GB', where: 'the United Kingdom' },
  INR: { locale: 'en-IN', where: 'India' },
};
export type TermKey = 'year' | 'split' | 'month';
export const TERMS: Record<TermKey, { rate: number }> = { year: { rate: 1 }, split: { rate: 1.05 }, month: { rate: 1.2 } };

type Plan = { key: string; name: string; price: Record<Currency, number>; business?: boolean; apps?: boolean; secure?: boolean; copilot?: boolean; addon?: boolean };
const p = (USD: number, EUR: number, GBP: number, INR: number) => ({ USD, EUR, GBP, INR });
export const PLANS: Plan[] = [
  { key: 'basic', name: 'Business Basic', price: p(7, 6.07, 5.4, 170), business: true },
  { key: 'standard', name: 'Business Standard', price: p(14, 12.13, 10.8, 860), business: true, apps: true },
  { key: 'premium', name: 'Business Premium', price: p(22, 19.06, 16.9, 1830), business: true, apps: true, secure: true },
  { key: 'standard-copilot', name: 'Business Standard with Copilot', price: p(23.5, 20.36, 18.1, 1955), business: true, apps: true, copilot: true },
  { key: 'premium-copilot', name: 'Business Premium with Copilot', price: p(32, 27.73, 24.6, 2660), business: true, apps: true, secure: true, copilot: true },
  { key: 'o365-e1', name: 'Office 365 E1', price: p(10, 8.66, 7.7, 830) },
  { key: 'o365-e3', name: 'Office 365 E3', price: p(26, 26.27, 23.3, 2165), apps: true },
  { key: 'o365-e5', name: 'Office 365 E5', price: p(41, 41.42, 36.8, 3410), apps: true },
  { key: 'm365-e3', name: 'Microsoft 365 E3', price: p(39, 37.78, 33.5, 3245), apps: true, secure: true },
  { key: 'm365-e5', name: 'Microsoft 365 E5', price: p(60, 58.13, 51.6, 4990), apps: true, secure: true },
  { key: 'copilot', name: 'Microsoft 365 Copilot add-on', price: p(30, 26, 23.1, 2495), addon: true },
];
