import { describe, expect, it } from 'vitest';
import { domainNames, games, practiceItems } from './games';

describe('MVP game catalog', () => {
  it('contains sixteen activities across all eight domains', () => {
    expect(games).toHaveLength(16);
    const counts = Object.keys(domainNames).map((domain) => games.filter((game) => game.domain === domain).length);
    expect(counts).toEqual([2, 2, 2, 2, 2, 2, 2, 2]);
  });
  it('has five answerable rounds per training activity', () => {
    for (const game of games) {
      expect(game.rounds, game.title).toHaveLength(5);
      for (const round of game.rounds) {
        expect(round.choices, game.title).toContain(round.answer);
        expect(round.hint.length).toBeGreaterThan(0);
        expect(round.explain.length).toBeGreaterThan(0);
      }
    }
  });
  it('keeps practice questions in their own content list', () => {
    expect(practiceItems).toHaveLength(4);
    expect(practiceItems.every((item) => item.choices.includes(item.answer))).toBe(true);
  });
});
