import type { Edge } from './types';

// The paths between components. `planned` marks a path the design has not built yet or
// that only stage 2 uses; those draw dashed.

export const edges: Edge[] = [
  // Runners and Baton
  { from: 'runner', to: 'api', label: 'claim · heartbeat · advance', fromSide: 'left', toSide: 'right' },
  { from: 'api', to: 'core', label: '' },
  { from: 'merge', to: 'ledger', label: 'reads approvals', planned: true, fromSide: 'left', toSide: 'right' },
  { from: 'delivery', to: 'needs', label: 'polls interact', fromSide: 'bottom', toSide: 'right' },

  // Runner → executor → sandbox
  { from: 'runner', to: 'executor', label: 'hands each leg' },
  { from: 'executor', to: 'harness', label: 'boots fresh sandbox', fromSide: 'left', toSide: 'left' },
  { from: 'executor', to: 'minter', label: 'mints gateway key', fromSide: 'right', toSide: 'top' },
  { from: 'executor', to: 'leggate', label: 'registers grant', fromSide: 'bottom', toSide: 'top' },
  { from: 'executor', to: 'archive', label: 'archives before destroy', fromSide: 'left', toSide: 'left' },
  { from: 'executor', to: 'embed', label: 'starts VM', fromSide: 'bottom', toSide: 'top' },

  // Sandbox → host services
  { from: 'grant', to: 'leggate', label: 'git + API, forge token', fromSide: 'top', toSide: 'bottom' },
  { from: 'grant', to: 'gateway', label: 'inference, gateway key', fromSide: 'top', toSide: 'bottom' },
  { from: 'harness', to: 'passthrough', label: 'Claude Code', planned: true, fromSide: 'top', toSide: 'bottom' },

  // Forge gate → GitHub
  { from: 'leggate', to: 'egress', label: '' },
  { from: 'merge', to: 'landing', label: 'push (socket peer)', planned: true },
  { from: 'landing', to: 'egress', label: '' },
  { from: 'egress', to: 'code', label: 'leg branches', fromSide: 'right', toSide: 'left' },
  { from: 'egress', to: 'default', label: 'landings', planned: true, fromSide: 'right', toSide: 'left' },

  // Inference
  { from: 'minter', to: 'gateway', label: '' },
  { from: 'gateway', to: 'compat', label: '', fromSide: 'right', toSide: 'left' },
  { from: 'gateway', to: 'chatgpt', label: '', fromSide: 'right', toSide: 'left' },
  { from: 'passthrough', to: 'anthropic', label: '', planned: true, fromSide: 'right', toSide: 'left' },

  // People
  { from: 'delivery', to: 'ntfy', label: 'publish', fromSide: 'right', toSide: 'left' },
  { from: 'ntfy', to: 'phone', label: 'push', fromSide: 'top', toSide: 'right' },
  { from: 'phone', to: 'dashboard', label: 'open leg', fromSide: 'top', toSide: 'top' },
  { from: 'owner', to: 'dashboard', label: 'decide · approve', fromSide: 'left', toSide: 'right' },
  { from: 'dashboard', to: 'legpage', label: 'mints join', fromSide: 'right', toSide: 'left' },
  { from: 'legpage', to: 'spotter', label: 'join, via E2B proxy', labelAt: 0.3 },
  { from: 'spotter', to: 'harness', label: 'runs the agent (ACP)', fromSide: 'top', toSide: 'bottom' },
  { from: 'executor', to: 'spotter', label: 'follows + checks journal', labelAt: 0.62 },
  { from: 'owner', to: 'default', label: 'lands control paths', fromSide: 'top', toSide: 'left' },

  // Forge → Baton
  { from: 'code', to: 'ci', label: '', fromSide: 'left', toSide: 'left' },
  { from: 'config', to: 'board', label: 'sync reads files', fromSide: 'bottom', toSide: 'right' },
  { from: 'tickets', to: 'config', label: '' },
  { from: 'wikis', to: 'tickets', label: '' },
];
