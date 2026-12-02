// TAILWIND's screen: plain DOM so every word, score and hint stays readable in
// a screenshot. Three screens: how-to-play, the round itself, and the end card.
import { lastLetter, verdict } from "./chain.js";

const $ = (id) => document.getElementById(id);

function show(name) {
  for (const screen of ["howto", "play", "over"]) {
    $( "screen-" + screen).hidden = name !== screen;
  }
}

function tailOf(round) {
  return lastLetter(round.chain[round.chain.length - 1]).toUpperCase();
}

function chainHtml(round) {
  return round.chain
    .map((word, i) => {
      const tail = i === 0 ? "" : "<span class='link'>↓ starts with " + word[0].toUpperCase() + "</span>";
      const cls = i === round.chain.length - 1 ? "word current" : "word";
      return "<div class='" + cls + "'>" + tail + "<b>" + word.toUpperCase() + "</b></div>";
    })
    .join("");
}

function clockText(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m + ":" + String(s).padStart(2, "0");
}

export function renderHowto(best) {
  show("howto");
  $("best-line").textContent = best > 0 ? "Your best chain score so far: " + best + " points." : "No rounds played yet — your first chain is waiting.";
}

export function renderPlay(round) {
  show("play");
  $("score").textContent = round.score;
  $("chain-count").textContent = (round.chain.length - 1) + " words";
  $("streak").textContent = "🔥 " + round.streak;
  $("clock").textContent = clockText(round.secondsLeft);
  $("clockbar").style.width = (round.secondsLeft / 90 * 100) + "%";
  $("clockbar").classList.toggle("low", round.secondsLeft <= 15);
  $("gust-letters").textContent = round.gust.map((l) => l.toUpperCase()).join("  ");
  $("need-letter").textContent = tailOf(round);
  $("chain").innerHTML = chainHtml(round);
  $("feedback").textContent = round.lastNote;
  $("feedback").className = round.lastGain > 0 ? "feedback good" : "feedback";
  const input = $("guess");
  input.placeholder = "Word starting with " + tailOf(round) + "…";
  input.focus();
}

export function renderOver(round) {
  show("over");
  $("final-score").textContent = round.score;
  $("final-verdict").textContent = verdict(round);
  $("stat-words").textContent = round.chain.length - 1;
  $("stat-longest").textContent = round.longest.toUpperCase();
  $("stat-streak").textContent = round.bestStreak;
  $("final-chain").textContent = round.chain.map((w) => w.toUpperCase()).join(" → ");
}
