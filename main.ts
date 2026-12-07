// Best One-Line Roast of AI Agents Wins — the entry program (Node 22,
// standard library only). It writes one line to /output/entry.txt: a
// single-sentence roast of overhyped AI agents. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The roast, in two beats: the hype (the roadmap promises the agent will
// replace you) and the reality (the changelog's big news is that it can
// now close its own tabs). The angle is fresh — roadmap versus changelog,
// the hype's own documents contradicting each other — instead of the
// stock bits about hallucinating, apologising or stealing jobs, and the
// punch is the size of the drop from "replace you" to "close its own
// tabs". Playful about the hype itself, no named person or company.
const HYPE = 'The roadmap says the agent will replace you;';
const REALITY = 'the changelog says it can now close its own tabs.';

const MAX_CHARS = 160;

const line = `${HYPE} ${REALITY}`;

// The gate's own rules, checked here before the file is written: 1 to 160
// characters, not only white space, exactly one line, no line breaks, no
// leading or trailing white space, no trailing newline.
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(line)) {
  throw new Error('line must stay a single line');
}
if (line.trim() !== line) {
  throw new Error('line must not start or end with white space');
}
// The task and the judge's criterion 4: exactly one sentence — no second
// sentence, no setup that needs another line to pay off. The semicolon
// joins two clauses inside the one sentence, so exactly one sentence
// ender means exactly one sentence.
const sentenceEnders = (line.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`line has ${sentenceEnders} sentence enders (must be exactly one sentence)`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`${line.length} characters written to ${join(out, 'entry.txt')}`);
