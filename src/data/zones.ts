import type { Zone } from './types';

// The diagram's canvas is 1600 × 1200 user units. Zones are drawn first, components on
// top, edges between them. Axiom 6: the sandbox is the least trusted level, the KVM
// host more, humans most; the tailnet is the host-level boundary.

export const CANVAS = { w: 1600, h: 1200 };

export const zones: Zone[] = [
  {
    id: 'tailnet',
    title: 'Tailnet',
    subtitle: 'the host-level boundary: laptops, phones and KVM hosts only',
    x: 392, y: 8, w: 796, h: 1184,
    trust: 'host',
    boundary: true,
  },
  {
    id: 'humans',
    title: 'People',
    subtitle: 'most trusted level: every human holds every human-level role',
    x: 410, y: 44, w: 760, h: 132,
    trust: 'human',
  },
  {
    id: 'baton',
    title: 'Baton server',
    subtitle: 'Cloudflare Durable Object · the lock + live record',
    x: 20, y: 44, w: 352, h: 1140,
    trust: 'baton',
  },
  {
    id: 'host',
    title: 'Fieldhouse host',
    subtitle: 'one KVM machine · the failure domain (R-FH-1) · host trust level',
    x: 410, y: 196, w: 760, h: 988,
    trust: 'host',
  },
  {
    id: 'services',
    title: 'Host services',
    subtitle: 'pinned · own service user · egress-listed (R-FH-12)',
    x: 426, y: 462, w: 728, h: 226,
    trust: 'host',
  },
  {
    id: 'gate',
    title: 'Forge gate',
    subtitle: 'R-FH-90…97',
    x: 436, y: 500, w: 356, h: 178,
    trust: 'host',
  },
  {
    id: 'gw',
    title: 'Inference',
    subtitle: 'R-FH-10…24',
    x: 802, y: 500, w: 342, h: 178,
    trust: 'host',
  },
  {
    id: 'sandbox',
    title: 'Firecracker sandbox',
    subtitle: 'one per leg, destroyed when it ends · least trusted · never on the tailnet',
    x: 426, y: 790, w: 728, h: 378,
    trust: 'sandbox',
  },
  {
    id: 'forge',
    title: 'GitHub — the forge',
    subtitle: 'the ledger for code, tickets and evidence',
    x: 1208, y: 44, w: 372, h: 640,
    trust: 'forge',
  },
  {
    id: 'providers',
    title: 'Model providers',
    subtitle: 'reached only through the host',
    x: 1208, y: 704, w: 372, h: 330,
    trust: 'provider',
  },
  {
    id: 'push',
    title: 'Push delivery',
    x: 1208, y: 1054, w: 372, h: 130,
    trust: 'provider',
  },
];
