// The Solana One-Liner Open entry.
// Deterministic: writes a fixed line to /output/entry.txt. No network, no clock, no randomness.

const LINE = "Solana settles a payment in 0.4 seconds for a fraction of a cent, and every app on it sees that payment instantly.";

import("node:fs").then((fs) => {
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
});
