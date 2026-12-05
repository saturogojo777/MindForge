export function scoreAnswer(answer: string, expected: string): boolean {
  return answer === expected;
}

export function summarize(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}
