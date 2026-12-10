import type { Status, Trust } from './types';

export const STATUS_LABEL: Record<Status, string> = {
  built: 'Built',
  partial: 'Partly built',
  designed: 'Designed',
  external: 'External',
};

export const TRUST_LABEL: Record<Trust, string> = {
  human: 'Human level',
  host: 'Host level',
  sandbox: 'Sandbox level (least trusted)',
  baton: 'Baton server',
  forge: 'Forge',
  provider: 'Outside the factory',
};
