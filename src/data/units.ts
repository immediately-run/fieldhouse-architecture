import type { Container, Unit } from './types';

// The diagram's canvas is 1600 × 1200 user units. Containers are drawn first and never
// open; units sit on top of them and open to show their components. Axiom 6: the sandbox
// is the least trusted level, the KVM host more, humans most; the tailnet is the
// host-level boundary.

export const CANVAS = { w: 1600, h: 1200 };

export const containers: Container[] = [
  {
    id: 'tailnet',
    title: 'Tailnet',
    subtitle: 'the host-level boundary: laptops, phones and KVM hosts only',
    icon: 'Network',
    x: 392, y: 8, w: 796, h: 1184,
    trust: 'host',
    boundary: true,
  },
  {
    id: 'host',
    title: 'Fieldhouse host',
    subtitle: 'one KVM machine · the failure domain · host trust level',
    icon: 'Server',
    x: 410, y: 196, w: 760, h: 988,
    trust: 'host',
  },
  {
    id: 'services',
    title: 'Host services',
    subtitle: 'pinned · own service user · egress-listed',
    icon: 'Lock',
    x: 426, y: 462, w: 728, h: 226,
    trust: 'host',
  },
];

export const units: Unit[] = [
  {
    id: 'people',
    title: 'People',
    subtitle: 'most trusted level · every human holds every human-level role',
    blurb: 'One to three humans who decide. Agents do the work.',
    points: [
      'Human attention is the measure of every tradeoff (Axiom 0).',
      'People answer Needs you, land control-path changes and run anything that touches a real credential.',
    ],
    icon: 'Users',
    x: 410, y: 44, w: 760, h: 132,
    trust: 'human',
  },
  {
    id: 'baton',
    title: 'Baton server',
    subtitle: 'on Cloudflare · the lock + live record',
    blurb: 'The coordinator: leases, courses, policy, and a record no push can rewrite.',
    points: [
      'One live claim per ticket, kept by heartbeat; a silent runner loses it.',
      'Every move is checked against a course; no model decides where a ticket goes next.',
      'Policy, grants and attestations live here, outside the repository agents write to.',
    ],
    icon: 'Waypoints',
    x: 20, y: 44, w: 352, h: 1140,
    trust: 'baton',
  },
  {
    id: 'runners',
    title: 'Runners',
    subtitle: 'trusted · run only owner-approved code',
    blurb: 'Baton runners claim tickets and hand every leg to a fresh sandbox.',
    points: [
      'The runner is trusted and not sandboxed; the agent it starts is not trusted.',
      'Its Baton key stays on the host. Every call into repository code runs in a sandbox.',
    ],
    icon: 'Play',
    x: 426, y: 236, w: 728, h: 214,
    trust: 'host',
  },
  {
    id: 'gate',
    title: 'Forge gate',
    subtitle: 'R-FH-90…97',
    blurb: 'Holds the host’s only GitHub credential and decides what a leg may write.',
    points: [
      'A leg gets a token for the gate, never a forge credential.',
      'Decides from refs and object ids, never from text a leg wrote.',
      'Only the merge runner reaches the landing level.',
    ],
    icon: 'ShieldCheck',
    x: 436, y: 500, w: 356, h: 178,
    trust: 'host',
  },
  {
    id: 'gw',
    title: 'Inference',
    subtitle: 'R-FH-10…24',
    blurb: 'Holds the model credentials and serves each leg on a per-leg key.',
    points: [
      'One LiteLLM gateway per host, sharing no state.',
      'Records counts, never prompts or responses.',
    ],
    icon: 'BrainCircuit',
    x: 802, y: 500, w: 342, h: 178,
    trust: 'host',
  },
  {
    id: 'support',
    title: 'Host support',
    subtitle: 'archive · runtime · baseline',
    blurb: 'The sandbox runtime, the leg archive and the pinned host baseline.',
    points: [
      'Self-hosted E2B boots each Firecracker microVM.',
      'Every host service is pinned and never updates itself.',
    ],
    icon: 'Wrench',
    x: 426, y: 700, w: 728, h: 84,
    trust: 'host',
  },
  {
    id: 'sandbox',
    title: 'Firecracker sandbox',
    subtitle: 'one per leg, destroyed when it ends · least trusted · never on the tailnet',
    blurb: 'Where the untrusted agent works: one microVM per leg, destroyed when it ends.',
    points: [
      'Holds only its leg grant: a gate token and a gateway key, both ending with the leg.',
      'Reaches only an egress allowlist; never the tailnet.',
      'Spotter shares the agent’s live session with the people who join it; review and test legs run in fresh sandboxes of their own.',
    ],
    icon: 'Box',
    x: 426, y: 796, w: 728, h: 378,
    trust: 'sandbox',
  },
  {
    id: 'forge',
    title: 'GitHub',
    subtitle: 'the ledger for code, tickets and evidence',
    blurb: 'Git holds the code, the tickets, the courses and the evidence.',
    points: [
      'Agents push their own branches; only trusted runners and the human-only identity land.',
      'Courses and CI workflows are control paths: only a human lands a change to them.',
    ],
    icon: 'Github',
    x: 1208, y: 44, w: 372, h: 640,
    trust: 'forge',
  },
  {
    id: 'providers',
    title: 'Model providers',
    subtitle: 'reached only through the host',
    blurb: 'The preferred provider and its fallbacks, reached only through the host.',
    points: [
      'The preferred provider comes first; every provider has a fallback (Axiom 3).',
      'No provider credential enters a sandbox.',
    ],
    icon: 'Sparkles',
    x: 1208, y: 704, w: 372, h: 330,
    trust: 'provider',
  },
  {
    id: 'push',
    title: 'Push delivery',
    subtitle: 'ntfy.sh',
    blurb: 'Carries Needs you to a phone.',
    points: ['Fixed text and a link; nothing a leg wrote.'],
    icon: 'BellRing',
    x: 1208, y: 1054, w: 372, h: 130,
    trust: 'provider',
  },
];
