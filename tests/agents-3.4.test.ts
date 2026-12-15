import { describe, expect, it } from 'vitest';
import { matchAgentByHintOrName } from '../src/core/routerEngine';
import { DEFAULT_HASH_DB } from '../src/shared/defaultHashDb';

describe('ZZZ 3.4 agents', () => {
  it('adds Sunbringer, Robin and Kafka to the built-in data', () => {
    for (const id of ['sunbringer', 'robin', 'kafka']) {
      expect(DEFAULT_HASH_DB.agents[id], id).toBeDefined();
    }
    expect(DEFAULT_HASH_DB.agents.sunbringer.element).toBe('Fire');
    expect(DEFAULT_HASH_DB.agents.robin.element).toBe('Ether');
    expect(DEFAULT_HASH_DB.agents.kafka.element).toBe('Electric');
  });

  it('marks the data as 3.4 and bumps the revision so installs refresh', () => {
    expect(DEFAULT_HASH_DB.game_patch).toContain('3.4');
    expect(DEFAULT_HASH_DB.builtin_revision).toBeGreaterThanOrEqual(4);
  });

  it('recognizes them by name', () => {
    expect(matchAgentByHintOrName('Sunbringer Lindverne', DEFAULT_HASH_DB)?.agent_id).toBe('sunbringer');
    expect(matchAgentByHintOrName('Kafka Requiem', DEFAULT_HASH_DB)?.agent_id).toBe('kafka');
  });
});
