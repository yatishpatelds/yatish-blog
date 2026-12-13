const copied = document.getElementById("copied");
document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href.split("#")[0]);
    copied.textContent = "Copied";
  } catch {
    copied.textContent = "Couldn’t copy";
  }
  setTimeout(() => { copied.textContent = ""; }, 2000);
});

// Mark the section being read in the table of contents.
const links = [...document.querySelectorAll(".toc a")];
const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
function mark() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  let current = heads.findLastIndex((h) => h.getBoundingClientRect().top < 140);
  if (atEnd) current = heads.length - 1;
  links.forEach((a, i) => i === Math.max(current, 0)
    ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}
if (links.length) {
  addEventListener("scroll", mark, { passive: true });
  mark();
}
