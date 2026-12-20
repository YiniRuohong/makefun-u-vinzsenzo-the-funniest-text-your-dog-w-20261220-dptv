import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { sentence, validateSentence } from "./sentence.ts";

async function main(): Promise<void> {
  const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  if (sentence !== sentence.trimEnd() || sentence.length < 1 || sentence.length > 199) {
    throw new Error("sentence assertion failed: need 1-199 characters and no trailing whitespace");
  }
  const problems = validateSentence(sentence);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(problem);
    }
    process.exitCode = 1;
    return;
  }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${sentence}\n`, "utf8");
  console.log(`wrote ${sentence.length} characters to ${target}`);
}

await main();
