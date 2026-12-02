// TAILWIND's rules, kept pure so the screen and the screenshots can replay them:
// a 90-second round; every new word must start with the last letter of the word
// before it; a word scores by length, gust letters pay a bonus, and an unbroken
// streak of good words pays a little more each time.
import { START_WORDS, WORDS } from "./words.js";

export const ROUND_SECONDS = 90;
export const GUST_BONUS = 25;
export const STREAK_BONUS = 5;
export const MIN_WORD = 3;

// Letters that are hard to follow: a word ending in one of these is worth a
// "brave tail" bonus, because the next word is harder to find.
const BRAVE_TAILS = new Set(["j", "q", "v", "x", "z"]);

export function pickStartWord(random) {
  return START_WORDS[Math.floor(random() * START_WORDS.length)];
}

// Three gust letters for a round: words containing one pay GUST_BONUS each.
export function pickGustLetters(random) {
  const pool = "aeioubcdfgklmnprst".split("");
  const gust = [];
  while (gust.length < 3) {
    const letter = pool[Math.floor(random() * pool.length)];
    if (!gust.includes(letter)) gust.push(letter);
  }
  return gust;
}

export function lastLetter(word) {
  return word[word.length - 1];
}

export function firstLetter(word) {
  return word[0];
}

/** A fresh round: the start word is already on the chain, the clock is full. */
export function newRound(random) {
  const start = pickStartWord(random);
  return {
    chain: [start],
    used: new Set([start]),
    score: 0,
    streak: 0,
    bestStreak: 0,
    longest: start,
    gust: pickGustLetters(random),
    secondsLeft: ROUND_SECONDS,
    over: false,
    lastGain: 0,
    lastNote: "Type a word that starts with " + lastLetter(start).toUpperCase() + ".",
  };
}

function clean(raw) {
  return raw.trim().toLowerCase().replace(/[^a-z]/g, "");
}

/**
 * Try to add `raw` to the round. Returns { ok, gain, message }: on success the
 * chain grows and the score rises; on failure nothing changes and the message
 * says exactly why, so the player can fix the next guess.
 */
export function playWord(round, raw) {
  const word = clean(raw);
  const need = lastLetter(round.chain[round.chain.length - 1]);
  if (word.length < MIN_WORD) {
    return fail(round, "Too short — words need at least " + MIN_WORD + " letters.");
  }
  if (firstLetter(word) !== need) {
    return fail(round, "Must start with " + need.toUpperCase() + " (the tail of " + round.chain[round.chain.length - 1].toUpperCase() + ").");
  }
  if (round.used.has(word)) {
    return fail(round, word.toUpperCase() + " is already in your chain.");
  }
  if (!WORDS.has(word)) {
    return fail(round, word.toUpperCase() + " is not in this game's word list — try another " + need.toUpperCase() + " word.");
  }
  let gain = word.length * 10;
  const gustHits = round.gust.filter((letter) => word.includes(letter));
  gain += gustHits.length * GUST_BONUS;
  if (BRAVE_TAILS.has(lastLetter(word))) gain += 20;
  round.streak += 1;
  round.bestStreak = Math.max(round.bestStreak, round.streak);
  gain += (round.streak - 1) * STREAK_BONUS;
  round.score += gain;
  round.chain.push(word);
  round.used.add(word);
  if (word.length > round.longest.length) round.longest = word;
  round.lastGain = gain;
  const parts = ["+" + gain + " points"];
  if (gustHits.length > 0) parts.push("gust " + gustHits.map((l) => l.toUpperCase()).join(", "));
  if (BRAVE_TAILS.has(lastLetter(word))) parts.push("brave tail +20");
  if (round.streak >= 3) parts.push("streak x" + round.streak);
  round.lastNote = word.toUpperCase() + " accepted! " + parts.join(" · ") + ". Next word starts with " + lastLetter(word).toUpperCase() + ".";
  return { ok: true, gain, message: round.lastNote };
}

function fail(round, message) {
  round.streak = 0;
  round.lastGain = 0;
  round.lastNote = message;
  return { ok: false, gain: 0, message };
}

/** One second of clock. Returns true the moment the round ends. */
export function tick(round) {
  if (round.over) return true;
  round.secondsLeft -= 1;
  if (round.secondsLeft <= 0) {
    round.secondsLeft = 0;
    round.over = true;
    return true;
  }
  return false;
}

/** A short verdict for the end screen, from how many words the chain holds. */
export function verdict(round) {
  const count = round.chain.length - 1;
  if (count >= 14) return "Chain Master — the tailwind is yours!";
  if (count >= 10) return "Word Storm — a mighty chain!";
  if (count >= 6) return "Smooth Sailing — a fine chain!";
  if (count >= 3) return "Getting Warm — keep the chain going!";
  return "First Steps — try again, the wind is kind!";
}
