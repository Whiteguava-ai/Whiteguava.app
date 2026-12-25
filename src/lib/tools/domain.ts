/** Turns whatever was pasted (a URL, an email address, a domain) into a plain host name, or null. */
export function cleanDomain(input: unknown): string | null {
  let s = String(input ?? '').trim().toLowerCase().slice(0, 300);
  s = s.replace(/^[a-z]+:\/\//, '').replace(/^.*@/, '').replace(/[/?#:].*$/, '').replace(/\.$/, '').replace(/^www\./, '');
  if (!s || s.length > 253) return null;
  try {
    s = new URL(`http://${s}`).hostname;
  } catch {
    return null;
  }
  return /^(?=.{4,253}$)([a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(s) ? s : null;
}
