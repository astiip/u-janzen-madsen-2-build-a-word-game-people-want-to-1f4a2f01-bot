// TAILWIND's wiring: buttons, the guess box, the 90-second clock, and the
// ?shot= scenes for screenshots. The rules themselves live in chain.js.
import { newRound, playWord, tick } from "./chain.js";
import { renderHowto, renderOver, renderPlay } from "./ui.js";
import { stageShot } from "./shots.js";

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

let round = newRound(Math.random);
let best = 0;
let timer = null;

function startRound() {
  round = newRound(Math.random);
  clearInterval(timer);
  timer = setInterval(() => {
    if (tick(round)) {
      clearInterval(timer);
      best = Math.max(best, round.score);
      renderOver(round);
    } else {
      renderPlay(round);
    }
  }, 1000);
  renderPlay(round);
}

function submitGuess() {
  const input = document.getElementById("guess");
  const result = playWord(round, input.value);
  input.value = "";
  renderPlay(round);
  if (result.ok) {
    input.classList.remove("bad");
  } else {
    input.classList.add("bad");
  }
}

document.getElementById("start-btn").addEventListener("click", startRound);
document.getElementById("again-btn").addEventListener("click", startRound);
document.getElementById("howto-btn").addEventListener("click", () => renderHowto(best));
document.getElementById("guess-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitGuess();
});

// Screenshot scenes: freeze the staged round instead of starting the clock.
if (shot === "play" || shot === "end") {
  const staged = stageShot(shot);
  round = staged.round;
  best = round.score;
  if (shot === "play") renderPlay(round);
  else renderOver(round);
} else {
  renderHowto(best);
}
