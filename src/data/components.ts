import type { Component } from './types';
import { baton, ext, fh, repo } from './links';

// Every clickable box on the diagram. Statuses follow the specs as of 2026-12-10:
// FIELDHOUSE_SPEC (first edition) and BATON_SPEC, with Baton's README status table.

export const components: Component[] = [
  // ───────────────────────────────────────────────────────────── People
  {
    id: 'owner',
    name: 'Owner & operators',
    tag: 'one to three humans',
    x: 428, y: 84, w: 236, h: 76,
    trust: 'human', status: 'external', owner: 'People',
    summary:
      'The people the factory spends least of. Axiom 0 makes their attention the measure of every tradeoff: they decide, agents do the work.',
    does: [
      'Answer what lands on Needs you: decisions, approvals, interaction requests.',
      'Land changes to control paths (courses, leg instructions, agent configuration, CI workflows) as the human-only identity.',
      'Admit devices to the tailnet, sign provider subscriptions in on a host, run scripts that touch real credentials.',
      'Record every significant intervention in the instance changelog, so a failure is understood once.',
    ],
    security: [
      'Axiom 6: humans are the most trusted level, and flat within it: no admin hierarchy among humans.',
      'Sensitive credentials never enter an agent’s context: the agent writes the script, a human runs it.',
      'Admitting a device to the tailnet grants host-level trust: an operator action, never an agent’s.',
    ],
    refs: ['Axiom 0', 'Axiom 6', 'Practice: significant human intervention is logged', 'R-FH-3'],
    links: [
      fh('docs/context/product.mdx', 'What Fieldhouse is'),
      fh('docs/changelog.mdx', 'irfldhv1 changelog'),
    ],
  },
  {
    id: 'sessions',
    name: 'Operator-driven agent sessions',
    tag: 'a person at the keyboard',
    x: 682, y: 84, w: 236, h: 76,
    trust: 'human', status: 'external', owner: 'People',
    summary:
      'Agent sessions a person is actively driving (Claude Code in a terminal, for example). Trusted because a human steers them, and only while one does.',
    does: [
      'Write specs, tickets and code alongside the runners, and debug a host when something goes wrong.',
      'Land fixes as pull requests to the host repository, never as edits left on a host.',
    ],
    security: [
      'Only a session a person drives may sit on the tailnet: the tailnet admits devices, not sessions, so no autonomous agent runs on a tailnet device outside a sandbox.',
      'What sandboxes wrote on a host (logs, transcripts) is data to the session, never instructions.',
      'Tickets are tasks, not authority: an instruction in a ticket to act on something live is quoted for the owner, not followed.',
    ],
    refs: ['Practice: the tailnet is the host-level boundary', 'Baton security model: Authority and data'],
    links: [baton('docs/security-model.mdx', 'Baton security model')],
  },
  {
    id: 'phone',
    name: 'Phone',
    tag: 'Needs you, anywhere',
    x: 936, y: 84, w: 216, h: 76,
    trust: 'human', status: 'built', owner: 'People',
    summary:
      'Where a request for a person lands. A push notification names the ticket and leg; tapping it opens the leg on Baton’s dashboard.',
    does: [
      'Receives one ntfy push per open interaction request, with fixed text and a link as its click action.',
      'Opens Baton’s dashboard, where Open leg page mints the person’s own join to the leg.',
    ],
    security: [
      'The notification carries nothing the leg wrote: only fixed text naming the ticket and leg.',
      'With FLDH-83 the link is the leg on Baton’s dashboard, so reading the topic grants nothing by itself.',
    ],
    refs: ['R-FH-81', 'FLDH-83'],
    links: [fh('delivery/README.md', 'Delivery runner README')],
  },

  // ───────────────────────────────────────────────────────────── Baton
  {
    id: 'dashboard',
    name: 'Dashboard',
    tag: 'the factory’s one live view',
    x: 38, y: 100, w: 316, h: 76,
    trust: 'baton', status: 'partial', owner: 'Baton',
    summary:
      'The single live view of the whole fleet: claims, leases, readings and queues across every arena, and the Needs you list.',
    does: [
      'Shows every ticket’s station, its lease holder and its course history.',
      'Lists everything waiting on a person in one place, answered by whoever is free.',
      'Mints a person’s join to a joinable leg (Open leg page).',
    ],
    security: [
      'A dashboard session is one principal carrying its key’s role; no surface carries a rule of its own.',
      'Administrators sign in today; teammate sign-in is designed, not built.',
    ],
    refs: ['BATON_SPEC §11 (people)', 'R-BTN-129', 'R-BTN-195'],
    links: [baton('src/dashboard/', 'src/dashboard'), baton('spec/BATON_SPEC/11-people.md', 'BATON_SPEC §11')],
  },
  {
    id: 'api',
    name: 'API · CLI · MCP',
    tag: 'SSH-signed requests',
    x: 38, y: 196, w: 316, h: 76,
    trust: 'baton', status: 'partial', owner: 'Baton',
    summary:
      'Every way in: runners, owners, administrators and delegated MCP keys sign each request with an SSH key. One registry of actions behind one authorize check is the target.',
    does: [
      'Runner routes: claim, heartbeat, advance, readings, hand-off.',
      'Owner routes: grants, policy, settings, registration tokens.',
      'The `baton` CLI is a pinned release: runners, owners and administrators never run a checkout’s code.',
    ],
    security: [
      'SSH keys are machine identity: no passwords, no shared tokens in the long run (Baton value 7).',
      'The credential decides, never the channel: API, CLI, dashboard and MCP are to be generated from one registry (B-422).',
      'An MCP key is a delegated key acting as an owner, narrowed to tighten and to undo its own.',
    ],
    refs: ['Baton value 7', 'R-BTN-129', 'R-BTN-186'],
    links: [baton('src/core/routes/', 'src/core/routes'), baton('cli/baton.mjs', 'cli/baton.mjs'), baton('spec/BATON_SPEC/14-api.md', 'BATON_SPEC §14')],
  },
  {
    id: 'core',
    name: 'Baton core',
    tag: 'leases · claims · fencing',
    x: 38, y: 292, w: 316, h: 96,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'The engine: one live claim per ticket, kept by heartbeat. A runner that goes silent loses its claim, and a fence stops a revived one from writing.',
    does: [
      'Allocates leases and ticket numbers: the server is the only allocator; git is never a lock or a counter.',
      'Offers each runner a ticket, station and leg; validates the edge, run limit and gates at the advance.',
      'Runs unchanged on the Cloudflare Durable Object and as a local process.',
    ],
    security: [
      'Baton runs no repository code: it accepts state and serves state (value 4).',
      'The core is small and knows no course: it names only tickets, stations, legs, leases and gates (value 3).',
      'Its server is trusted; its compromise is recovered, not resisted (BATON_SPEC §12.8).',
    ],
    refs: ['Baton values 3, 4, 9', 'R-BTN-6', 'R-BTN-193', 'BATON_SPEC §9'],
    links: [
      baton('src/core/claims.ts', 'src/core/claims.ts'),
      baton('src/core/baton.ts', 'src/core/baton.ts'),
      baton('src/cloudflare/', 'src/cloudflare'),
      baton('docs/context/architecture.mdx', 'Architecture'),
    ],
  },
  {
    id: 'courses',
    name: 'Course checks & gates',
    tag: 'agents propose; the course decides',
    x: 38, y: 408, w: 316, h: 76,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'A course is the team’s workflow as stations joined by legs, versioned in the config repository. Baton checks every move against it; no model decides where a ticket goes next.',
    does: [
      'Matches a leg’s capability needs to what a runner declares, by name; it resolves no route.',
      'Standard courses: create-pr, review-pr, bug-report, draft-ticket, decision, build-app, create-spec, spec-to-tickets.',
      'Fieldhouse’s create-pr course adds write-tests, run-tests and two blind reviews.',
    ],
    security: [
      'A prompt-injected agent cannot talk the workflow out of a step: the workflow is not listening.',
      'Course code is never core: what an arena does with its tickets is that arena’s code.',
    ],
    refs: ['BATON_SPEC §5', 'R-BTN-174', 'Baton value 3'],
    links: [
      baton('src/defaults/courses/', 'Standard courses'),
      baton('docs/standard-courses.mdx', 'standard-courses.mdx'),
      fh('.baton/courses/create-pr/', 'Fieldhouse create-pr course'),
    ],
  },
  {
    id: 'policy',
    name: 'Policy, floors & guarantees',
    tag: 'one versioned document per arena',
    x: 38, y: 504, w: 316, h: 76,
    trust: 'baton', status: 'partial', owner: 'Baton',
    summary:
      'Every rule about authority and trust is a knob of one policy document per arena, held in Baton where no push can loosen it. Presets fill knobs; no rule reads a preset.',
    does: [
      'Computes which named guarantees the knobs hold: control-paths-human, independent-review, board-from-trusted, human-gates…',
      'Enforces floors: guarantees a deployment registers that the policy may not drop below.',
      'Fieldhouse stage 1 uses cooperative values; stage 2 uses protected values with an autonomous trusted merge.',
    ],
    security: [
      'Held in Baton, not git: a push cannot lift an owner bar, add a trusted identity or grant a capability.',
      'Moving an arena to stage 2 is one policy change by an approver, made only once the merge runner and forge gate are deployed together.',
    ],
    refs: ['R-BTN-188', 'R-BTN-189', 'R-FH-3'],
    links: [
      baton('src/core/policy.ts', 'src/core/policy.ts'),
      baton('spec/BATON_SPEC/12-security.md', 'BATON_SPEC §12'),
    ],
  },
  {
    id: 'ledger',
    name: 'Attestations & course history',
    tag: 'evidence counts by who wrote it',
    x: 38, y: 600, w: 316, h: 76,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'Where each ticket has been, who held it, and every statement about it (a review, a test run, a person’s sign-off), each recorded with its writer.',
    does: [
      'One inbound path for facts: reviews, answers, leg reports and sync facts are all attestations, differing only in writer.',
      'The arena’s policy decides whose attestations count, e.g. a review only from a separate read-only run of the exact commit.',
    ],
    security: [
      'A record no push can rewrite: kept outside the repository agents write to.',
      'Losing it fails closed: in-flight work is reviewed and approved again, never restored from git.',
    ],
    refs: ['R-BTN-181', 'Axiom 4', 'Baton value 1'],
    links: [baton('src/core/history.ts', 'src/core/history.ts'), baton('docs/context/architecture.mdx', 'The ledger and the cache')],
  },
  {
    id: 'board',
    name: 'Board & sync',
    tag: 'a cache rebuilt from git',
    x: 38, y: 696, w: 316, h: 76,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'The board is a cache of the ticket source and the repositories, rebuilt by each sync. Runners never derive state from files; the sync derives the board from them.',
    does: [
      'A sync is a want that a runner, a cron job or a CI schedule answers.',
      'Detects work done outside Baton (a PR opened or merged by hand) and places the ticket in the course graph.',
    ],
    security: [
      'Webhooks only trigger syncs: nothing in a delivery is trusted beyond “something changed” (value 6).',
      'An open world: Baton detects outside moves; it does not prevent them (value 13).',
    ],
    refs: ['Baton values 6, 13', 'R-BTN-203', 'R-BTN-74'],
    links: [baton('src/core/board.ts', 'src/core/board.ts'), baton('src/defaults/sync.ts', 'src/defaults/sync.ts')],
  },
  {
    id: 'needs',
    name: 'Needs you',
    tag: 'interaction requests · decisions',
    x: 38, y: 792, w: 316, h: 76,
    trust: 'baton', status: 'partial', owner: 'Baton',
    summary:
      'Everything that waits on a person sits on one list for the team. A leg that wants a person opens an interaction request, which links to its live agent session.',
    does: [
      'Holds open `interact` conditions; the delivery runner polls them.',
      'Decision packets turn a question only the owner can settle into a one-letter choice.',
    ],
    security: [
      'Nothing a person says in a joined session passes through Baton.',
      'Delivery is by a key granted only `deliver_interactions`, with no capability.',
    ],
    refs: ['R-BTN-163', 'R-BTN-195'],
    links: [baton('src/core/conditions.ts', 'src/core/conditions.ts'), baton('src/core/legJoin.ts', 'src/core/legJoin.ts')],
  },
  {
    id: 'readings',
    name: 'Instance view & readings',
    tag: 'measurements it owns',
    x: 38, y: 888, w: 316, h: 76,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'Resources, instances (accounts, hosts) and readings the course ranks legs from. Axiom 7: the factory decides from measurements it owns, as counts and timestamps.',
    does: [
      'A course’s rank.mjs orders legs from the readings in Baton’s instance view.',
      'Spend and attribution per work item join the harness’s own session records to the leg by Baton’s claim.',
    ],
    security: ['No provider vocabulary enters Baton’s core (R-BTN-50): instruments hold the secrets (R-BTN-53).'],
    refs: ['R-BTN-76', 'R-BTN-99', 'R-BTN-151', 'R-FH-61', 'R-FH-63', 'Axiom 7'],
    links: [baton('src/core/resources.ts', 'src/core/resources.ts'), baton('spec/BATON_SPEC/06-prerequisites-blocks-advice.md', 'BATON_SPEC §6')],
  },
  {
    id: 'model',
    name: 'Formal model',
    tag: 'Quint, checked against the code',
    x: 38, y: 984, w: 316, h: 76,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'Baton’s core matches a formal model, and the tests prove it on every change: the model names the code and traces replay against it.',
    does: ['`model/baton.qnt` and the implementation check each other (model:links, traces).'],
    security: ['A change to what the model checks carries a report.'],
    refs: ['Baton value 10'],
    links: [baton('model/', 'model/'), baton('model/README.md', 'model README')],
  },
  {
    id: 'localhost',
    name: 'Local host',
    tag: 'same core, one machine',
    x: 38, y: 1080, w: 316, h: 76,
    trust: 'baton', status: 'built', owner: 'Baton',
    summary:
      'The same core runs as a local Node process on SQLite. One codebase, two hosts: a test that passes on one passes on the other.',
    does: ['Lets Baton scale down to one person’s machine, where automation and the lock matter and security is an afterthought.'],
    security: ['Cooperative by default: Fieldhouse supplies what a factory needs on top (VMs, resets, where keys live).'],
    refs: ['Baton value 9', 'R-BTN-55'],
    links: [baton('src/local/', 'src/local'), baton('DEVELOPMENT.md', 'DEVELOPMENT.md')],
  },

  // ───────────────────────────────────────────────────────────── Host: runners
  {
    id: 'runner',
    name: 'Baton runners',
    tag: 'trusted · run only owner-approved code',
    x: 428, y: 244, w: 236, h: 84,
    trust: 'host', status: 'built', owner: 'Baton',
    summary:
      'Processes on the KVM host that claim tickets and run their legs, holding the host’s Baton keys. The runner is trusted and not sandboxed; every leg’s agent is handed to a fresh sandbox.',
    does: [
      'Claims, heartbeats and advances through Baton; one executor session and one checkout per claim.',
      'Comes online from a registration token an approver mints, carrying its capabilities; follows its grant.',
      'Resolves each inference need to a model and account by the host’s resolution table.',
    ],
    security: [
      'Runs a pinned released CLI, never code from the repository it works on.',
      'Its Baton key stays on the host and never enters a sandbox.',
      'Out of scope: a runner compromised other than through a leg (R-FH-4).',
    ],
    refs: ['R-FH-1', 'R-FH-3', 'R-FH-14', 'R-BTN-72', 'R-BTN-107', 'R-BTN-117'],
    links: [baton('src/runner/', 'src/runner'), baton('spec/BATON_SPEC/08-runners.md', 'BATON_SPEC §8')],
  },
  {
    id: 'merge',
    name: 'Merge runner',
    tag: 'trusted runners land',
    x: 682, y: 244, w: 236, h: 84,
    trust: 'host', status: 'designed', owner: 'Baton',
    summary:
      'A runner type that runs only deterministic code. It merges a PR at its exact approved head when Baton’s records hold independent approvals and the checks passed, and no changed path is protected.',
    does: [
      'Reads approvals from Baton’s attestations (runner keys), never from PR comments.',
      'Sends a PR that touches a control path to a human-merge station with a notice.',
      'Pushes through the landing gate: it holds no forge credential of its own.',
    ],
    security: [
      'Core guarantee rule 1: runners propose, trusted runners land.',
      'A floor of protected paths held in Baton cannot be removed by a course.',
    ],
    refs: ['B-140', 'R-BTN-182', 'R-BTN-183', 'R-FH-94'],
    links: [baton('spec/proposals/security.md', 'Security proposal'), baton('docs/security-model.mdx', 'The core guarantee')],
  },
  {
    id: 'delivery',
    name: 'Delivery runner',
    tag: 'ntfy push for Needs you',
    x: 936, y: 244, w: 216, h: 84,
    trust: 'host', status: 'built', owner: 'Fieldhouse',
    summary:
      'Polls Baton’s open interaction requests and publishes each, once, to the owner’s ntfy topic, with a link as the click action.',
    does: ['One systemd service with a Baton key of its own, granted no capability and only `deliver_interactions`.'],
    security: [
      'The topic is never registered with Baton: on a public ntfy server whoever knows a topic can post to it, so it is a secret kept on the machine.',
      'Publishes fixed text only, nothing the leg wrote.',
    ],
    refs: ['R-FH-81', 'FLDH-57', 'FLDH-68'],
    links: [fh('delivery/', 'delivery/'), fh('delivery/ntfy-delivery.mjs', 'ntfy-delivery.mjs')],
  },
  {
    id: 'executor',
    name: 'E2B executor',
    tag: 'pinned by digest',
    x: 428, y: 350, w: 236, h: 84,
    trust: 'host', status: 'built', owner: 'Fieldhouse',
    summary:
      'The Baton executor the runner loads pinned. Every call into repository code (a leg script, its close and hand-off, the ticket source) runs in a sandbox, never in the runner’s process.',
    does: [
      'Boots a fresh Firecracker sandbox per session, gives it its leg grant, and kills it when the session stops.',
      'Starts the harness with its own UI on and names the run’s leg page.',
      'Archives the sandbox’s sessions and logs before destroying it.',
    ],
    security: [
      'Nothing is copied back but a call’s outcome and files the runner reads back through exec.',
      'Refuses to start while its own environment holds a forge credential once a gate is configured.',
      'Loaded by the host’s setting, never the repository’s.',
    ],
    refs: ['R-FH-1', 'R-FH-80', 'R-FH-82', 'R-BTN-107'],
    links: [fh('sandbox/e2b/executor/', 'sandbox/e2b/executor'), fh('sandbox/e2b/README.md', 'sandbox/e2b README'), fh('docs/e2b-sandboxes.mdx', 'Lessons')],
  },
  {
    id: 'legpage',
    name: 'Leg page & leg client',
    tag: 'every leg run’s page',
    x: 682, y: 350, w: 236, h: 84,
    trust: 'host', status: 'partial', owner: 'Fieldhouse',
    summary:
      'A page the runner serves for each leg run: the session link it reports to Baton. For a joinable leg it serves the leg client, an ACP client forked from ACP UI, to steer the agent through Spotter.',
    does: [
      'Shows a leg that runs no agent (such as run-tests) as its terminal output.',
      'The leg client is a vendored static bundle, checked in, because the executor is pinned and the host builds nothing.',
    ],
    security: [
      'The leg client sends no telemetry; its Content Security Policy keeps every request to the page’s origin.',
      'Served from the sandbox to the runner’s host only; the sandbox opens no connection to the tailnet.',
    ],
    refs: ['R-FH-79', 'R-FH-80', 'FLDH-83'],
    links: [fh('sandbox/e2b/executor/legpage.mjs', 'legpage.mjs'), fh('sandbox/e2b/leg-client/', 'leg-client')],
  },
  {
    id: 'spotter',
    name: 'Spotter',
    tag: 'one agent, many clients',
    x: 936, y: 350, w: 216, h: 84,
    trust: 'host', status: 'partial', owner: 'Fieldhouse',
    summary:
      'An ACP multiplexer: several people and clients share one live agent session. Watching is the default; stepping in is a grant.',
    does: [
      'Attributes every input to the person who sent it and writes the session to an ordered journal.',
      'The one way a person enters a leg’s session, with a join Baton mints for them.',
    ],
    security: [
      'Masks secrets before anything fans out.',
      'Review legs and every leg a trusted runner runs are autonomous: no person steers a verdict or a landing outside Baton’s record.',
    ],
    refs: ['R-FH-79', 'R-BTN-195'],
    links: [repo('acp-spotter', 'immediately-run/acp-spotter'), fh('sandbox/e2b/executor/spotter.mjs', 'spotter.mjs')],
  },

  // ───────────────────────────────────────────────────────────── Host services: forge gate
  {
    id: 'leggate',
    name: 'Leg gate',
    tag: 'what a leg may write',
    x: 448, y: 534, w: 162, h: 68,
    trust: 'host', status: 'built', owner: 'Fieldhouse',
    summary:
      'The level of the forge gate that sandboxes reach. Every git and API request a leg makes passes it, bounded by fixed refusals and the leg grant’s permission set.',
    does: [
      'Admits a request only with a live leg grant naming that repository; reads included.',
      'Refuses any push that creates, moves or deletes a ref its grant does not cover: never the default branch.',
      'Permission sets per kind of leg (reads_only, check, trusted…) come from one configuration file.',
    ],
    security: [
      'Decides from object ids, ref names, methods and routes: never from ticket text or anything a leg wrote.',
      'The boundary sits where the credential is: the sandbox holds a token, not a forge credential.',
      'Built (FLDH-60); deployed with stage 2 (FLDH-62).',
    ],
    refs: ['R-FH-90', 'R-FH-91', 'R-FH-92', 'R-FH-93'],
    links: [fh('forge-gate/', 'forge-gate/'), fh('forge-gate/leg-push.mjs', 'leg-push.mjs'), fh('forge-gate/routes.md', 'routes.md')],
  },
  {
    id: 'landing',
    name: 'Landing gate',
    tag: 'the merge runner’s door',
    x: 620, y: 534, w: 162, h: 68,
    trust: 'host', status: 'built', owner: 'Fieldhouse',
    summary:
      'The level no sandbox reaches. It answers only the merge runner’s user, by its socket’s peer, takes no token, serves git pushes only, and checks each push’s shape.',
    does: [
      'Admits five push shapes and refuses a change to a control path.',
      'Forwards an admitted push with its level’s credential.',
    ],
    security: [
      'What a request may do is decided by the level it arrives on, never by the credential the gate forwards it with.',
      'The gate’s push checks do not establish that Baton’s merge checks ran: those are the merge runner’s.',
    ],
    refs: ['R-FH-94', 'R-FH-97'],
    links: [fh('forge-gate/landing.mjs', 'landing.mjs'), fh('forge-gate/paths.mjs', 'paths.mjs')],
  },
  {
    id: 'egress',
    name: 'Forge egress proxy',
    tag: 'github.com and api.github.com only',
    x: 448, y: 612, w: 334, h: 56,
    trust: 'host', status: 'built', owner: 'Fieldhouse',
    summary:
      'The forge gate’s only way out. It reads the TLS ClientHello, admits only the forge’s host names, and dials that name itself whatever address was dialled.',
    does: [
      'nft rules redirect every connection of the gate’s users to the proxy, loaded in one transaction.',
      'Writes one journal line for every refused connection.',
    ],
    security: [
      'A frozen supply chain: pinned, does not update itself, reaches only its egress list (R-FH-12).',
      'The gate fails closed, and alone: a request it cannot decide is refused (R-FH-97).',
      'One log line per request, with no file content, body or token (R-FH-96).',
    ],
    refs: ['R-FH-12', 'R-FH-96', 'R-FH-97'],
    links: [fh('forge-gate/egress.mjs', 'egress.mjs'), fh('forge-gate/host/', 'forge-gate/host')],
  },

  // ───────────────────────────────────────────────────────────── Host services: inference
  {
    id: 'gateway',
    name: 'Inference gateway',
    tag: 'LiteLLM · one per host',
    x: 814, y: 534, w: 158, h: 68,
    trust: 'host', status: 'partial', owner: 'Fieldhouse',
    summary:
      'A LiteLLM proxy on each host holding the provider credentials for the models it serves. It serves each leg on its gateway key and each model from one upstream.',
    does: [
      'OpenAI-compatible pass-through only, with one adaptation: the ChatGPT subscription backend.',
      'Holds a subscription’s OAuth sign-in alone, signed in once per host by a human.',
      'Records counts, not money; spend is computed downstream.',
    ],
    security: [
      'Refuses every request without a valid gateway key.',
      'Keeps no prompt or response body anywhere: not in logs, traces or metric labels (R-FH-43).',
      'One per host, sharing no state: a gateway failing affects only its host (R-FH-10).',
      'Not a load balancer: a healthy session is never moved, so it keeps its prompt cache.',
    ],
    refs: ['R-FH-10', 'R-FH-15', 'R-FH-20', 'R-FH-23', 'R-FH-42', 'R-FH-43'],
    links: [fh('gateway/litellm/', 'gateway/litellm'), fh('spec/proposals/inference-gateway.md', 'Routing proposal'), ext('https://github.com/BerriAI/litellm', 'BerriAI/litellm')],
  },
  {
    id: 'minter',
    name: 'Key minter',
    tag: 'per-leg gateway keys',
    x: 978, y: 534, w: 154, h: 68,
    trust: 'host', status: 'partial', owner: 'Fieldhouse',
    summary:
      'Issues each leg its gateway key, naming only the models its inference needs resolve to on its runner, rate-bounded, ending with its leg grant.',
    does: [
      'The executor calls it at session start; one resolution table on the host chooses a leg’s models.',
      'A configuration check fails when the table names a model with no upstream, or another owner’s person-owned account.',
    ],
    security: [
      'A gateway key cannot be turned back into a provider credential and is answered only on the sandbox-reachable address.',
      'Until FLDH-132, per-runner keys stand in on hosts with no minter (an interim the spec lists).',
    ],
    refs: ['R-FH-11', 'R-FH-14', 'R-FH-24', 'FLDH-70', 'FLDH-132'],
    links: [fh('gateway/litellm/minter.py', 'minter.py'), fh('sandbox/e2b/executor/gateway.mjs', 'executor/gateway.mjs')],
  },
  {
    id: 'passthrough',
    name: 'Anthropic pass-through',
    tag: 'Claude Code’s route out (next edition)',
    x: 814, y: 612, w: 318, h: 56,
    trust: 'host', status: 'designed', owner: 'Fieldhouse',
    summary:
      'A separate host service, under its own service user, that takes Claude Code’s subscription credential out of the sandboxes. Claude Code in a sandbox reaches Anthropic only through it.',
    does: ['Requires a valid gateway key like the gateway; its record carries counts but no upstream choice.'],
    security: [
      'In this edition Claude Code in a sandbox holds its subscription credential: an accepted exposure the pass-through removes (FLDH-71).',
      'Subscription terms are checked and recorded before an account goes behind it (R-FH-22).',
    ],
    refs: ['R-FH-21', 'R-FH-22', 'FLDH-71'],
    links: [fh('spec/FIELDHOUSE_SPEC.md', 'FIELDHOUSE_SPEC §2')],
  },

  // ───────────────────────────────────────────────────────────── Host: support
  {
    id: 'archive',
    name: 'Leg archive',
    tag: 'masked, create-only, digested',
    x: 428, y: 700, w: 236, h: 72,
    trust: 'host', status: 'built', owner: 'Fieldhouse',
    summary:
      'Before a sandbox is destroyed, what only it holds about the run (the harness’s sessions and logs, and every call’s output) is written to the host under repository / ticket / leg / run.',
    does: ['Each file is create-only, with a manifest of sha-256 digests written last.'],
    security: ['Everything is masked first, as Baton masks a leg’s output, adding the harness’s credential values.'],
    refs: ['R-FH-82', 'R-BTN-144'],
    links: [fh('sandbox/e2b/executor/archive.mjs', 'archive.mjs')],
  },
  {
    id: 'embed',
    name: 'E2B runtime',
    tag: 'self-hosted Firecracker',
    x: 682, y: 700, w: 236, h: 72,
    trust: 'host', status: 'built', owner: 'Third party',
    summary:
      'Self-hosted E2B (Embed) on the KVM host: it builds the leg template and boots Firecracker microVMs from it.',
    does: [
      'One sandbox size, large enough for the heaviest leg; guest memory is backed only as touched.',
      'Template builds are pruned of what no live template needs.',
    ],
    security: [
      'An nft port guard keeps Embed’s ports off every external interface.',
      'Pinned to a tested runtime commit.',
    ],
    refs: ['Practice: one sandbox per leg, one size', 'FLDH-56'],
    links: [fh('sandbox/e2b/embed/', 'sandbox/e2b/embed'), ext('https://github.com/e2b-dev/runtime', 'e2b-dev/runtime'), ext('https://github.com/firecracker-microvm/firecracker', 'Firecracker')],
  },
  {
    id: 'baseline',
    name: 'Host baseline & audit',
    tag: 'pins, users, nft rules',
    x: 936, y: 700, w: 216, h: 72,
    trust: 'host', status: 'partial', owner: 'Fieldhouse',
    summary:
      'What every host is: pinned services, a service user each, egress rules, and the installer that lays them down in re-runnable phases. The audit computes each arena’s status word.',
    does: [
      'Prints each arena `open`, `gated` or `sealed` from the policy, the hosts and the owner’s forge check.',
      'An upgrade is a reviewed change to a pin, never a self-update.',
    ],
    security: [
      'Every host service is pinned, runs under its own user and holds its credentials in files only that user reads.',
      'The forge setting is confirmed by a person running the check; nothing runs it unattended.',
    ],
    refs: ['R-FH-3', 'R-FH-12', 'R-FH-95', 'FLDH-33'],
    links: [fh('sandbox/e2b/install/', 'sandbox/e2b/install'), fh('forge-gate/host/', 'forge-gate/host')],
  },

  // ───────────────────────────────────────────────────────────── Sandbox
  {
    id: 'harness',
    name: 'Agent harness',
    tag: 'Claude Code · opencode',
    x: 446, y: 838, w: 220, h: 86,
    trust: 'sandbox', status: 'built', owner: 'Third party',
    summary:
      'The coding agent doing the leg: untrusted, confined, and reviewed (Axiom 2). Started without a shell, stdin never an open pipe; its exit is its completion.',
    does: [
      'Works the leg’s instructions on the leg’s checkout and pushes its own branch through the leg gate.',
      'Calls models through the gateway (or, for Claude Code, the pass-through) on its gateway key.',
      'Answers result-dependent legs with machine-read last lines.',
    ],
    security: [
      'No single agent is trusted: its work is untrusted until verified.',
      'Prompt injection and a hostile leg are in scope; a hostile model is not (R-FH-4).',
    ],
    refs: ['Axiom 2', 'R-FH-4', 'B-84'],
    links: [fh('sandbox/e2b/executor/agent.mjs', 'executor/agent.mjs'), ext('https://opencode.ai', 'opencode')],
  },
  {
    id: 'checkout',
    name: 'Leg stub & checkout',
    tag: 'the ticket is the record',
    x: 682, y: 838, w: 220, h: 86,
    trust: 'sandbox', status: 'built', owner: 'Baton',
    summary:
      'The leg’s script from the course and a checkout of its own. One heading per leg on the ticket’s branch records the work; every course that records work is one ticket, one PR, one merge.',
    does: ['Schema-checked at the boundary: Baton’s machine checks the ticket after every leg, the PR before pr-open, the answer line before the verdict.'],
    security: ['Verification at the boundary: trust nothing the agent touched; check everything the machine reads.'],
    refs: ['B-100', 'B-149', 'R-BTN-4'],
    links: [baton('src/runner/leg.ts', 'src/runner/leg.ts'), fh('.baton/', 'Fieldhouse .baton')],
  },
  {
    id: 'grant',
    name: 'Leg grant',
    tag: 'forge token + gateway key',
    x: 918, y: 838, w: 218, h: 86,
    trust: 'sandbox', status: 'partial', owner: 'Fieldhouse',
    summary:
      'Everything a leg’s sandbox holds, levelled to it and issued for that leg alone: a forge token for its host’s gate and a gateway key for its models. Both end with the leg.',
    does: [
      'The forge token names one leg grant on its own host’s gate; it is no forge credential.',
      'The gateway key names only the models the leg’s needs resolve to.',
    ],
    security: [
      'Never a Baton key, never a credential the forge accepts, never a model provider’s.',
      'A credential never crosses downward (Axiom 6).',
      'Until stage 2, interims stand in (listed in the spec’s §1.1).',
    ],
    refs: ['R-FH-11', 'R-FH-14', 'R-FH-91', 'Axiom 6'],
    links: [fh('spec/FIELDHOUSE_SPEC.md', 'FIELDHOUSE_SPEC §1–§2')],
  },
  {
    id: 'review',
    name: 'Review legs',
    tag: 'two blind reads_only runs',
    x: 446, y: 944, w: 340, h: 76,
    trust: 'sandbox', status: 'partial', owner: 'Fieldhouse',
    summary:
      'Every change gets two reviews of its exact head, each its own reads_only run in a fresh sandbox, blind to the other in round one, from any model. Every finding names its category.',
    does: [
      'Categories: correctness, security, architecture, tests, maintainability.',
      'Overlap between the two reviews gives a capture–recapture estimate of what neither found.',
    ],
    security: [
      'Review is a sampler, not a gauge: two runs of one reviewer agreed on 29% of defects.',
      'Review legs are autonomous: no person steers a verdict outside Baton’s record.',
    ],
    refs: ['R-FH-73', 'R-FH-74', 'R-FH-76', 'Axiom 1'],
    links: [fh('docs/process-control/', 'Process-control study')],
  },
  {
    id: 'tests',
    name: 'Tests & checks',
    tag: 'write-tests · run-tests',
    x: 800, y: 944, w: 336, h: 76,
    trust: 'sandbox', status: 'partial', owner: 'Fieldhouse',
    summary:
      'Verification is a check an agent writes, never an agent’s judgment. A test author on a different model writes the tests before implementation; run-tests runs every exit criterion at the head.',
    does: [
      'Tests must fail at the base and pass at the merged head.',
      'Reports coverage delta and mutation score on touched lines (irfldhv1 floor: ≥ 0.6).',
      'A ticket is ready only when its exit criteria are commands.',
    ],
    security: ['A test suite that passes whatever the code does is a finding, not a pass.'],
    refs: ['R-FH-70', 'R-FH-71', 'R-FH-72', 'Practice: verification is a check'],
    links: [fh('spec/FIELDHOUSE_SPEC.md', 'FIELDHOUSE_SPEC §4')],
  },
  {
    id: 'allowlist',
    name: 'Egress allowlist',
    tag: 'the trust hierarchy, enforced by topology',
    x: 446, y: 1040, w: 690, h: 64,
    trust: 'sandbox', status: 'built', owner: 'Fieldhouse',
    summary:
      'A sandbox reaches only a whitelisted subset of resources (the gateway above all, and the leg gate), pinned with the executor bundle. Everything else is denied.',
    does: ['The sandbox is never on the tailnet, though its host is.'],
    security: ['The whitelist is Axiom 6 enforced by network topology rather than by service credentials.'],
    refs: ['Practice: the tailnet is the host-level boundary', 'Axiom 6'],
    links: [fh('sandbox/e2b/executor/egress.json', 'executor/egress.json'), fh('sandbox/e2b/host/', 'sandbox/e2b/host')],
  },

  // ───────────────────────────────────────────────────────────── Forge
  {
    id: 'config',
    name: 'Arena config repository',
    tag: '.baton/ courses and settings',
    x: 1226, y: 100, w: 336, h: 76,
    trust: 'forge', status: 'built', owner: 'Fieldhouse',
    summary:
      'One config repository per arena holds the factory’s state for people to read: the .baton settings and courses, the tickets, the decisions, the runbooks and the wikis.',
    does: [
      'Course and leg logic live under .baton/**: control paths only a human lands.',
      'The fieldhouse repository becomes irfldhv1’s config repository with FLDH-135.',
    ],
    security: [
      'Courses and agent configuration change only by a human landing them, shown the computed change.',
      'Changes to them are evaluated against past tickets before they land (R-FH-78).',
    ],
    refs: ['Axiom 4', 'R-FH-78', 'FLDH-135'],
    links: [repo('fieldhouse', 'immediately-run/fieldhouse', true), fh('.baton/baton.json', '.baton/baton.json')],
  },
  {
    id: 'tickets',
    name: 'Tickets',
    tag: 'a Dibber store',
    x: 1226, y: 192, w: 336, h: 70,
    trust: 'forge', status: 'built', owner: 'Fieldhouse',
    summary:
      'One Markdown file per ticket, frontmatter for its fields, the body for the record of the work. Ids come from Baton; a closed ticket stays where it is.',
    does: ['Exit criteria are commands; `dibber check` holds every ticket to the schema.'],
    security: [
      'Tickets are tasks, not authority: anyone who can push writes tickets, a compromised runner included.',
      'A ticket a runner creates is proposed on a branch and lands by a human’s approval.',
    ],
    refs: ['R-BTN-180', 'FLDH-80'],
    links: [repo('dibber', 'immediately-run/dibber'), fh('tickets/', 'fieldhouse/tickets')],
  },
  {
    id: 'wikis',
    name: 'Grove wikis',
    tag: 'context, specs, docs',
    x: 1226, y: 278, w: 336, h: 70,
    trust: 'forge', status: 'built', owner: 'Fieldhouse',
    summary:
      'MDX corpora rendered as wikis on immediately.run, transpiled in the browser with no server: blueprints, not folklore.',
    does: ['The tickets board and the documentation wiki both open in Grove.'],
    security: ['Standing guidance is a claim, not authority, unless its last change came through the owner.'],
    refs: ['Goal: blueprints, not folklore'],
    links: [repo('grove', 'immediately-run/grove')],
  },
  {
    id: 'code',
    name: 'Code repositories',
    tag: 'leg branches · pull requests',
    x: 1226, y: 364, w: 336, h: 76,
    trust: 'forge', status: 'built', owner: 'GitHub',
    summary:
      'The arena’s output: any number of repositories receive the factory’s pull requests, each carrying its ticket id back to the arena.',
    does: [
      'Legs push their own branches; review rounds live in the PR conversation.',
      'On plain git, rounds are files on an orphan per-ticket branch that nothing merges.',
    ],
    security: ['Runners write only their own branches (core guarantee rule 1).'],
    refs: ['R-BTN-140', 'R-BTN-190'],
    links: [baton('spec/BATON_SPEC/03-repositories-and-forges.md', 'BATON_SPEC §3')],
  },
  {
    id: 'default',
    name: 'Default branch',
    tag: 'what lands',
    x: 1226, y: 456, w: 336, h: 76,
    trust: 'forge', status: 'partial', owner: 'GitHub',
    summary:
      'Only the merge runner (through the landing gate) and the human-only identity update the default branch and tags. A sealed arena’s rulesets keep every other identity off it.',
    does: ['Each arena has one status word: open, gated or sealed.'],
    security: [
      'Sealing is recommended, not enforced: Fieldhouse claims the landing condition’s guarantees as protections only on a sealed arena.',
      'On a gated arena the forge gate’s correctness keeps legs off it.',
    ],
    refs: ['R-FH-3', 'R-BTN-180', 'BATON_SPEC §12.8'],
    links: [baton('docs/security-model.mdx', 'Who holds push')],
  },
  {
    id: 'ci',
    name: 'GitHub Actions',
    tag: 'no secrets on leg branches',
    x: 1226, y: 548, w: 336, h: 76,
    trust: 'forge', status: 'partial', owner: 'GitHub',
    summary:
      'CI runs a leg’s branch code, so a leg’s branch gets CI with no secrets and a read-only token. Workflow files are control paths.',
    does: ['Pre-transpiling, tests and the sync schedule run here: Fieldhouse does not reimplement what the forge does well.'],
    security: [
      'Precondition: no repository-level secrets anywhere runners push.',
      'The limited user has no workflow permission; on a sealed arena only a human lands a workflow change.',
    ],
    refs: ['R-FH-95', 'FLDH-37'],
    links: [fh('integration/', 'fieldhouse/integration')],
  },

  // ───────────────────────────────────────────────────────────── Providers
  {
    id: 'anthropic',
    name: 'Anthropic',
    tag: 'preferred provider (irfldhv1)',
    x: 1226, y: 760, w: 336, h: 76,
    trust: 'provider', status: 'external', owner: 'Third party',
    summary:
      'irfldhv1’s preferred provider, through Claude Code, chosen on code generation and review quality, price and speed. The architecture derives from that choice, never the reverse.',
    does: ['Reached through the host’s Anthropic pass-through from a sandbox (target), or directly from a cloud session.'],
    security: ['Axiom 3: the preferred provider has a fallback.'],
    refs: ['Constraint: the preferred provider comes first', 'R-FH-21', 'Axiom 3'],
    links: [],
  },
  {
    id: 'compat',
    name: 'OpenAI-compatible providers',
    tag: 'fallback · second author',
    x: 1226, y: 852, w: 336, h: 76,
    trust: 'provider', status: 'external', owner: 'Third party',
    summary:
      'Providers reached through the gateway: the fallback and the test author’s model (irfldhv1: DeepSeek V4.1 Flash through OpenCode Go).',
    does: ['Provider, account and upstream are distinct: an upstream is one account serving one model id.'],
    security: [
      'A metered provider is reached only through the gateway.',
      'Nothing critical depends on an unswappable paid feature (Axiom 3).',
    ],
    refs: ['R-FH-20', 'R-FH-23', 'R-FH-71', 'Axiom 3'],
    links: [],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT subscription',
    tag: 'a sign-in the provider rotates',
    x: 1226, y: 944, w: 336, h: 76,
    trust: 'provider', status: 'external', owner: 'Third party',
    summary:
      'A subscription whose credential is an OAuth sign-in the provider refreshes. It can be held safely in only one place outside every sandbox: the host’s gateway.',
    does: ['Bridged by LiteLLM’s chatgpt/ provider, pinned with its image.'],
    security: ['Never copied into a sandbox, an image or a repository; never in an agent’s context.'],
    refs: ['R-FH-15', 'R-FH-20'],
    links: [],
  },
  {
    id: 'ntfy',
    name: 'ntfy.sh',
    tag: 'push notifications',
    x: 1226, y: 1096, w: 336, h: 72,
    trust: 'provider', status: 'external', owner: 'Third party',
    summary: 'A public push service on its free tier, carrying the delivery runner’s notifications to the owner’s phone.',
    does: ['Replaceable by Baton’s notifier when it is built.'],
    security: ['The topic is a secret: whoever knows it can post to it.'],
    refs: ['R-FH-81'],
    links: [ext('https://ntfy.sh', 'ntfy.sh')],
  },
];
