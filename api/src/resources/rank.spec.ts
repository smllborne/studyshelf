import { describe, expect, it } from 'vitest';
import { rankByTopic } from './rank.js';

describe('rankByTopic', () => {
  const items = [{ topic: 'design' }, { topic: 'backend' }, { topic: 'math' }];

  it('puts the most saved topic first and drops unknown topics', () => {
    const result = rankByTopic(items, ['Backend', 'backend', 'design']);
    expect(result.map((r) => r.topic)).toEqual(['backend', 'design']);
  });

  it('returns nothing when nothing is saved', () => {
    expect(rankByTopic(items, [])).toEqual([]);
  });
});