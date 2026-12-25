export type Cloud = 'standard' | 'azure' | 'aws' | 'gcp';

/** Addresses each network keeps for itself, and the subnet sizes it accepts. */
export const CLOUDS: Record<Cloud, { name: string; head: number; tail: number; min: number; max: number }> = {
  standard: { name: 'Standard', head: 1, tail: 1, min: 0, max: 32 },
  azure: { name: 'Azure', head: 4, tail: 1, min: 2, max: 29 },
  aws: { name: 'AWS', head: 4, tail: 1, min: 16, max: 28 },
  gcp: { name: 'Google Cloud', head: 2, tail: 2, min: 4, max: 29 },
};

export function parseCidr(input: string): { ip: number; prefix: number } | null {
  const m = input.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\s*\/\s*(\d{1,2})|\s+(\d{1,3}(?:\.\d{1,3}){3}))?$/);
  if (!m) return null;
  const oct = m.slice(1, 5).map(Number);
  if (oct.some((o) => o > 255)) return null;
  let prefix = m[5] === undefined ? 24 : Number(m[5]);
  if (m[6]) {
    const bits = m[6].split('.').map((o) => Number(o).toString(2).padStart(8, '0')).join('');
    if (!/^1*0*$/.test(bits) || bits.length !== 32) return null;
    prefix = bits.replace(/0/g, '').length;
  }
  if (prefix > 32) return null;
  return { ip: oct.reduce((n, o) => n * 256 + o, 0), prefix };
}

export const dotted = (n: number) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join('.');

export function describe(ip: number, prefix: number, cloud: Cloud) {
  const size = 2 ** (32 - prefix);
  const network = Math.floor(ip / size) * size;
  const last = network + size - 1;
  const c = CLOUDS[cloud];
  const plain = cloud === 'standard' && prefix >= 31;
  const usable = plain ? size : Math.max(0, size - c.head - c.tail);
  return {
    size, network, last, usable,
    first: plain ? network : network + c.head,
    end: plain ? last : last - c.tail,
    mask: 2 ** 32 - size,
    wildcard: size - 1,
    allowed: prefix >= c.min && prefix <= c.max,
    kind: kindOf(network),
  };
}

const RANGES: [string, string][] = [
  ['10.0.0.0/8', 'Private'], ['172.16.0.0/12', 'Private'], ['192.168.0.0/16', 'Private'], ['100.64.0.0/10', 'Shared (carrier NAT)'],
  ['127.0.0.0/8', 'Loopback'], ['169.254.0.0/16', 'Link-local'], ['224.0.0.0/4', 'Multicast'], ['240.0.0.0/4', 'Reserved'],
];
function kindOf(n: number) {
  for (const [cidr, name] of RANGES) {
    const r = parseCidr(cidr)!;
    const size = 2 ** (32 - r.prefix);
    if (n >= r.ip && n < r.ip + size) return name;
  }
  return 'Public';
}
