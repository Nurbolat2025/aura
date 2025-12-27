const KEYWORDS = [
  "банк","карта","код","срочно","заблокирован",
  "verify","account","urgent"
];

export function analyzeTextForFraud(text) {
  if (!text) return { level: "NONE" };

  let risk = 0;
  const lower = text.toLowerCase();

  if (/http|www/.test(lower)) risk += 0.3;
  if (KEYWORDS.some(k => lower.includes(k))) risk += 0.4;
  if (lower.includes("!")) risk += 0.1;

  if (risk >= 0.7) return { level: "HIGH" };
  if (risk >= 0.4) return { level: "MEDIUM" };
  if (risk >= 0.2) return { level: "LOW" };
  return { level: "NONE" };
}
