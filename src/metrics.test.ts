import { describe, expect, it } from 'vitest';
import { scoreAnswer, summarize } from './metrics';

describe('training task metrics', () => {
  it('scores only the expected response as correct', () => {
    expect(scoreAnswer('▲', '▲')).toBe(true);
    expect(scoreAnswer('●', '▲')).toBe(false);
  });
  it('summarizes task accuracy without a norm conversion', () => {
    expect(summarize(4, 5)).toBe(80);
    expect(summarize(0, 5)).toBe(0);
    expect(summarize(1, 0)).toBe(0);
  });
});
