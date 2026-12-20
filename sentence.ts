export const sentence =
  "incident report: leaf barked at. squirrel detained, released on good behavior. ate a sock. feeling weird about the sock. mailman still at large. send cheese.";

export function validateSentence(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0) {
    problems.push("sentence is empty");
  }
  if (text.length > 199) {
    problems.push(`sentence is too long: ${text.length} characters (max 199)`);
  }
  if (/\s$/.test(text)) {
    problems.push("sentence has trailing whitespace");
  }
  return problems;
}
