// Topic filter and search. Without JS every post is simply listed.
const bar = document.getElementById("filters");
const buttons = [...bar.querySelectorAll("button")];
const search = document.getElementById("q");
const cards = [...document.querySelectorAll("#posts .post-card")];
let topic = "";

function update() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  for (const card of cards) {
    const match = (!topic || card.dataset.topic === topic) && card.dataset.text.includes(q);
    card.hidden = !match;
    shown += match;
  }
  for (const b of buttons) b.setAttribute("aria-pressed", b.dataset.filter === topic);
  document.getElementById("empty").hidden = shown > 0;
  document.getElementById("count").textContent =
    `${shown} ${shown === 1 ? "post" : "posts"}${topic ? ` in ${topic}` : ""}`;
}

for (const b of buttons) b.addEventListener("click", () => { topic = b.dataset.filter; update(); });
search.addEventListener("input", update);
bar.hidden = false;
update();
