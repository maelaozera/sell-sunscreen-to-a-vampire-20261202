// Sell Sunscreen to a Vampire — entry program.
//
// The whole entry is one line of sales copy, kept as a plain constant
// below. This script checks it against the competition gate (1-199
// characters, a single line, no leading or trailing space) and then
// writes it to /output/entry.txt, where the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch is assembled by a small builder so the copy lives in one
// place and the program flow below stays generic: a vampire dad who
// has missed every daytime game. The sunscreen is named outright
// (SPF 50), the vampire is named outright, the joke lands on a fresh,
// specific payoff (the sidelines, not a coffin or a mirror), and the
// line ends on the purchase itself.
function buildEntry(): string {
  const hook = "Vampire, one coat of SPF 50 and you can finally watch";
  const payoff =
    " your kid's soccer game without bursting into flames — buy the bottle, the sidelines miss you.";
  return hook + payoff;
}

const ENTRY = buildEntry();

// --- Validation helpers (each gate is its own named check) -----------
function checkLength(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} characters, must be 1-199`);
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function checkEdgeWhitespace(text: string): void {
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function validateEntry(text: string): void {
  checkLength(text);
  checkSingleLine(text);
  checkEdgeWhitespace(text);
  checkNotBlank(text);
}

// --- Output helpers -------------------------------------------------
function writeEntry(text: string, outPath: string): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

function reportEntry(text: string, outPath: string): void {
  console.log(`Wrote ${text.length} characters to ${outPath}`);
}

function runEntryProgram(): void {
  const outPath = "/output/entry.txt";
  validateEntry(ENTRY);
  writeEntry(ENTRY, outPath);
  reportEntry(ENTRY, outPath);
}

runEntryProgram();
