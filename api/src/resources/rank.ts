export function rankByTopic<T extends { topic: string }>(
  candidates: T[],
  savedTopics: string[],
): T[] {
  const score = new Map<string, number>();
  for (const topic of savedTopics) {
    const key = topic.toLowerCase();
    score.set(key, (score.get(key) ?? 0) + 1);
  }
  const get = (topic: string) => score.get(topic.toLowerCase()) ?? 0;

  return candidates
    .filter((c) => get(c.topic) > 0)
    .sort((a, b) => get(b.topic) - get(a.topic));
}