// TAILWIND's screenshot scenes behind ?shot=start|play|end. Each one replays the
// real rules from a fixed seed, so the frame is what a short game really looks
// like and the same seed always gives the same frame.
import { newRound, playWord } from "./chain.js";

// A demo chain that obeys the tail rule the whole way: APPLE → EAGLE → EGG →
// GRAPE → ELEPHANT → TIGER → ROCKET → TULIP → PEACH → HORSE → EEL → LION.
const DEMO_WORDS = [
  "eagle", "egg", "grape", "elephant", "tiger", "rocket", "tulip", "peach",
  "horse", "eel", "lion",
];

// A tiny fixed-seed random so the start word and gust letters never wobble.
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

/**
 * Build the round for the named scene (start, play or end; any other name is
 * start) and return the screen to draw and the seconds left on its clock.
 */
export function stageShot(name) {
  const round = newRound(seededRandom(7));
  // Force the demo's opening word so the staged chain is always the same.
  round.chain = ["apple"];
  round.used = new Set(["apple"]);
  round.longest = "apple";
  round.gust = ["e", "r", "t"];
  round.lastNote = "Type a word that starts with E.";
  if (name !== "play" && name !== "end") return { screen: "howto", round };
  for (const word of DEMO_WORDS) playWord(round, word);
  if (name === "end") {
    round.secondsLeft = 0;
    round.over = true;
    return { screen: "over", round };
  }
  round.secondsLeft = 47;
  return { screen: "play", round };
}
