"use strict";
const $ = id => document.getElementById(id);
let items = [];
let visible = [];
let newest = true;
let current = 0;
let opener = null;

function meta(item) {
  return String(item.number).padStart(4, "0") + " · " + item.date + " · " + item.time + " PT";
}
function dayLabel(day) {
  return new Intl.DateTimeFormat("en-US", {year:"numeric", month:"long", day:"numeric", timeZone:"UTC"})
    .format(new Date(day + "T00:00:00Z"));
}
function render() {
  const terms = $("filter").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  visible = items.filter(item => terms.every(term => item.caption.toLowerCase().includes(term)));
  if (newest) visible.reverse();
  $("newest").setAttribute("aria-pressed", String(newest));
  $("oldest").setAttribute("aria-pressed", String(!newest));
  $("count").textContent = visible.length + " of " + items.length + " images";
  const fragment = document.createDocumentFragment();
  let day = null, grid = null;
  visible.forEach((item, index) => {
    if (item.date !== day) {
      day = item.date;
      const section = document.createElement("section");
      const head = document.createElement("div");
      head.className = "section-head";
      const h = document.createElement("h2");
      h.textContent = dayLabel(day);
      head.append(h);
      grid = document.createElement("div");
      grid.className = "grid";
      section.append(head, grid);
      fragment.append(section);
    }
    const card = document.createElement("figure");
    card.className = "card";
    const link = document.createElement("a");
    link.href = item.image;
    link.setAttribute("aria-label", "Enlarge " + meta(item) + ": " + item.caption);
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.width = item.width;
    img.height = item.height;
    img.src = item.thumb;
    img.alt = item.caption;
    link.append(img);
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(index);
      $("lightbox").showModal();
      document.body.classList.add("locked");
    });
    const caption = document.createElement("figcaption");
    const id = document.createElement("span");
    id.className = "id";
    id.textContent = meta(item);
    const text = document.createElement("span");
    text.textContent = item.caption;
    caption.append(id, text);
    card.append(link, caption);
    grid.append(card);
  });
  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No captions match this filter.";
    fragment.append(empty);
  }
  $("gallery").replaceChildren(fragment);
}
function show(index) {
  current = index;
  const item = visible[index];
  $("full").src = item.image;
  $("full").alt = item.caption;
  $("lightmeta").textContent = meta(item);
  $("lightcaption").textContent = item.caption;
  $("position").textContent = (index + 1) + " / " + visible.length;
  $("prev").disabled = index === 0;
  $("next").disabled = index === visible.length - 1;
}
function move(delta) {
  const next = current + delta;
  if (next >= 0 && next < visible.length) show(next);
}
$("newest").addEventListener("click", () => { newest = true; render(); });
$("oldest").addEventListener("click", () => { newest = false; render(); });
let timer;
$("filter").addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(render, 100);
});
$("prev").addEventListener("click", () => move(-1));
$("next").addEventListener("click", () => move(1));
$("close").addEventListener("click", () => $("lightbox").close());
$("lightbox").addEventListener("click", event => {
  if (event.target === $("lightbox") || event.target.classList.contains("stage")) $("lightbox").close();
});
$("lightbox").addEventListener("close", () => {
  document.body.classList.remove("locked");
  $("full").removeAttribute("src");
  if (opener) opener.focus({preventScroll:true});
});
document.addEventListener("keydown", event => {
  if (!$("lightbox").open) return;
  if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
});
let touchX = null;
$("lightbox").addEventListener("touchstart", event => { touchX = event.changedTouches[0].clientX; }, {passive:true});
$("lightbox").addEventListener("touchend", event => {
  if (touchX === null) return;
  const dx = event.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
}, {passive:true});
function updateTop() {
  const showTop = window.scrollY > 400;
  $("totop").classList.toggle("show", showTop);
  $("totop").tabIndex = showTop ? 0 : -1;
}
window.addEventListener("scroll", updateTop, {passive:true});
$("totop").addEventListener("click", () => window.scrollTo({top:0}));
updateTop();
fetch("data.json", {cache:"no-cache"})
  .then(response => {
    if (!response.ok) throw new Error("Could not load gallery data");
    return response.json();
  })
  .then(data => { items = data; render(); })
  .catch(() => { $("gallery").textContent = "The gallery could not be loaded. Please reload the page."; });
