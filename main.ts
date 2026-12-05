// Indonesia in One Line — entry program.
//
// Writes a single line promoting Indonesia to /output/entry.txt.
// Deterministic: the same bytes on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Stand at the edge of Bromo's crater at dawn, sulfur in the air, then eat rendang still warm from the wok — Indonesia is one flight away, and mornings there taste like this.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-check the gate the grader enforces: 1–280 characters, one line.
const written = [...ENTRY];
if (written.length < 1 || written.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`entry failed gate: ${written.length} chars`);
}
