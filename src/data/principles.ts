// The frame around the diagram: goals, values and security guarantees, condensed from
// Fieldhouse's "What Fieldhouse is", FIELDHOUSE_SPEC, and Baton's values and security model.

export interface Principle {
  id: string;
  title: string;
  body: string;
  /** A Lucide icon name, for the card layouts. */
  icon?: string;
}

export const goals: Principle[] = [
  {
    id: 'G1',
    icon: 'Workflow',
    title: 'The full lifecycle, worked by agents.',
    body: 'A request becomes a ticket, a ticket a pull request, a pull request a merge, a merge a deploy, a deploy a measurement, a measurement a response, with coding agents doing the work and people deciding.',
  },
  {
    id: 'G2',
    icon: 'Layers',
    title: 'Compose, don’t rebuild.',
    body: 'Open source where a good component exists (LiteLLM, Firecracker, KVM, E2B); self-built where the factory’s needs shape the part (Baton, Grove, Dibber, the forge gate, the courses).',
  },
  {
    id: 'G3',
    icon: 'Coins',
    title: 'A limited provider budget, spent deliberately.',
    body: 'Throughput is bounded by model spend, so token efficiency is a design goal: sessions keep their prompt cache, subscriptions are used inside their windows, spend is attributed per work item.',
  },
  {
    id: 'G4',
    icon: 'Gauge',
    title: 'Every scarce resource is accounted.',
    body: 'Model tokens, runner compute, human-in-the-loop requests and forge quotas are each visible and attributed to the work item that spent them, so optimisation aims where it matters most.',
  },
  {
    id: 'G5',
    icon: 'BookOpen',
    title: 'Blueprints, not folklore.',
    body: 'The design is written down spec by spec and page by page, so it can be followed and audited today and adopted component by component later. Components sit in slots; the slot is named first.',
  },
  {
    id: 'G6',
    icon: 'UsersRound',
    title: 'People govern the process, not every change.',
    body: 'Baton’s bet: the scarcest resource in a software team is people’s attention. The lock, the rules and the record hold whoever does the work, so people answer only what nothing cheaper can.',
  },
];

export const axioms: Principle[] = [
  { id: 'A0', title: 'The measure.', body: 'Human engineering time and focus is the bottleneck; every tradeoff is judged by the human minutes it spends or saves.' },
  { id: 'A1', title: 'Human review is not the gate.', body: 'It does not scale with agentic velocity. Quality comes from the process: automated verification on every change, machine checks at every boundary, review treated as sampling.' },
  { id: 'A2', title: 'No single agent is trusted.', body: 'An agent’s work is untrusted until verified: confine it where confinement is possible, and review its output.' },
  { id: 'A3', title: 'Nothing critical depends on an unswappable paid feature.', body: 'Proprietary features may be used only where a less desirable fallback exists.' },
  { id: 'A4', title: 'The config repository and Baton hold the state; agents write the repository.', body: 'Git holds the work; Baton holds what no push may decide. Every other piece of state is a cache. Where a guarantee needs a human, the human is asked at the narrowest point, shown the change as computed.' },
  { id: 'A5', title: 'Dozens of agents in parallel.', body: 'No ticket waits on another’s write, no shared file is a serialization point, no lock is held across a leg.' },
  { id: 'A6', title: 'Trust is an explicit hierarchy, flat within each level.', body: 'Sandbox < KVM host < humans. Every credential belongs to the lowest level that may hold it and never crosses downward. Within a level, all are equal.' },
  { id: 'A7', title: 'The factory decides from measurements it owns.', body: 'Speed, availability, spend and authorship are measured where they happen, attributed to the work item, and recorded as counts and timestamps, never estimates.' },
];

export const practices: Principle[] = [
  { id: 'P1', title: 'An open world: detect, don’t assume.', body: 'Actors outside Baton open, review and merge PRs. Baton gates only its own state; it detects outside moves and places the ticket.' },
  { id: 'P2', title: 'The tailnet is the host-level boundary.', body: 'Only the trusted reach it: people, the sessions they drive, and runners running owner-approved code. A sandbox never does.' },
  { id: 'P3', title: 'One sandbox per leg, one sandbox size.', body: 'No leg can starve another’s; the sandbox is the blast radius. Packing returns only when measurements say it pays.' },
  { id: 'P4', title: 'Significant human intervention is logged.', body: 'A failure is understood once and becomes a ticket, not a rediscovery.' },
  { id: 'P5', title: 'Verification is a check an agent writes, never an agent’s judgment.', body: 'A script, a test, an assertion that answers mechanically. Credentials stay with the human who runs the script.' },
];

export const batonValues: Principle[] = [
  { id: 'B1', title: 'Git is the truth about the work; Baton holds what no write may decide.', body: 'Lost Baton state fails closed.' },
  { id: 'B2', title: 'Advice never refuses.', body: 'Baton gates only safety; ordering and recommendations may be overridden, and overriding is logged.' },
  { id: 'B3', title: 'The core is small and knows no course.', body: 'Anything that needs to know what a leg means is course code.' },
  { id: 'B4', title: 'Baton runs no repository code.', body: 'It accepts state and serves state.' },
  { id: 'B5', title: 'One Baton per team.', body: 'One instance serves every arena; a second is a split view of the same fleet.' },
  { id: 'B6', title: 'Webhooks only trigger syncs.', body: 'The sync reads what changed; nothing in a delivery is trusted.' },
  { id: 'B7', title: 'SSH keys are machine identity.', body: 'No passwords, no shared tokens in the long run.' },
  { id: 'B8', title: 'Baton runs without GitHub.', body: 'Any forge, or a plain git server, is enough.' },
  { id: 'B9', title: 'One codebase, two hosts.', body: 'The same core on Cloudflare and as a local process.' },
  { id: 'B10', title: 'The code is checked against the model.', body: 'A formal model, proved on every change.' },
  { id: 'B11', title: 'Works with the factory, belongs to none of it.', body: 'What a sandbox, harness or wiki needs lands as a general mechanism.' },
  { id: 'B12', title: 'The lock and the live record, not a gatekeeper of the work.', body: 'With one opt-in exception: trusted runners decide what lands.' },
  { id: 'B13', title: 'Detect outside moves; don’t prevent them.', body: 'A factory that needs a course followed strictly gates events at the forge.' },
];

export const guarantees: Principle[] = [
  { id: 'S1',
    icon: 'Key', title: 'A credential never crosses downward.', body: 'A leg’s sandbox holds only its leg grant: a forge token for its host’s gate and a gateway key for its models, both ending with the leg. Never a Baton key, a forge credential or a provider credential.' },
  { id: 'S2',
    icon: 'Box', title: 'The blast radius is one sandbox.', body: 'Every leg runs in a fresh Firecracker microVM, destroyed when the leg ends, reaching only an egress allowlist and never the tailnet.' },
  { id: 'S3',
    icon: 'GitMerge', title: 'Runners propose; trusted runners land.', body: 'The forge gate keeps a leg off the default branch, deciding from refs and object ids, never from text a leg wrote. Only the merge runner, through the landing gate, and the human-only identity land.' },
  { id: 'S4',
    icon: 'Hand', title: 'No control-path change lands without a human.', body: 'Courses, leg instructions, agent configuration and CI workflows are landed by a human, shown the measured result beside the diff; a floor of protected paths in Baton cannot be removed by a course.' },
  { id: 'S5',
    icon: 'ScrollText', title: 'A record no push can rewrite.', body: 'Claims, course history, attestations, policy and grants live in Baton, outside the repository agents write. Losing them fails closed: work is reviewed and approved again.' },
  { id: 'S6',
    icon: 'SearchCheck', title: 'Evidence counts by who wrote it.', body: 'Approvals come from Baton’s records, never PR comments; independent review means two reads_only runs of the exact head in fresh sandboxes.' },
  { id: 'S7',
    icon: 'Route', title: 'The workflow cannot be talked out of a step.', body: 'Courses are checked by Baton, not by an agent, so a prompt-injected agent has nobody to persuade.' },
  { id: 'S8',
    icon: 'Pin', title: 'Host services are frozen and fail closed.', body: 'Pinned, own service user, egress-listed, no self-update. The forge gate refuses what it cannot decide.' },
  { id: 'S9',
    icon: 'EyeOff', title: 'Leg branches run CI with no secrets.', body: 'A workflow run on a leg’s branch executes its code, so it gets a read-only token and no repository secret.' },
  { id: 'S10',
    icon: 'Ban', title: 'Counts, not content.', body: 'No prompt or response body is kept or exported; secrets are masked before a session fans out or a sandbox is archived.' },
];

export const outOfScope =
  'Out of scope by design: a hostile model that plants a defect and hides it when it reviews, and a runner, host or host service compromised other than through a leg. A hostile leg, its paths into host components, and prompt injection stay in scope.';

export const stageNote =
  'These are the design’s guarantees. irfldhv1 runs stage 1 today, with the interims FIELDHOUSE_SPEC §1.1 lists; the forge gate deploys with stage 2, and Fieldhouse claims the landing guarantees as protections only on a sealed arena.';
