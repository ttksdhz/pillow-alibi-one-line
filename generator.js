"use strict";

// Candidate lines considered for the pillow's alibi.
// generateEntry() deterministically returns the chosen submission.
const CANDIDATES = [
  "I didn't make you late — I just held your head hostage in the dream where you were already at work.",
  "Your alarm went off; I just convinced your head it was a snooze button.",
  "Blame the dream, not me — I only kept you there for one more scene.",
];

function generateEntry() {
  return CANDIDATES[0];
}

module.exports = { generateEntry, CANDIDATES };
