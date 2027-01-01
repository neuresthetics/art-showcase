"use strict";
const $ = id => document.getElementById(id);
$("full").addEventListener("load", fullRendering);
let items = [];
let visible = [];
let newest = true;
let category = "all";
let current = 0;
let opener = null;

let cards = [];
let observer = null;
let resizeTimer = null;
let lastWidth = 0;

function ratio(item) {
  return (item.originalWidth || item.width) / (item.originalHeight || item.height);
}
function rendering(img, item, displayedWidth, sourceWidth) {
  const pixel = item.format === "PNG" || item.format === "GIF";
  img.style.imageRendering = pixel && displayedWidth >= sourceWidth * .98 ? "pixelated" : "auto";
}
function updateRendering(card) {
  const item = card.item;
  const img = card.querySelector("img");
  const width = parseFloat(card.style.width) || 0;
  const full = img.dataset.full === "true";
  rendering(img, item, width, full ? item.originalWidth : item.width);
}
function upgrade(img) {
  const card = img.closest(".card");
  if (!card || img.dataset.loading === "true" || img.dataset.full === "true") return;
  const item = card.item;
  const width = parseFloat(card.style.width) || 0;
  if (width * (window.devicePixelRatio || 1) <= item.width * 1.1) return;
  if (item.originalWidth <= item.width && item.format !== "GIF") return;
  img.dataset.loading = "true";
  const preloader = new Image();
  preloader.onload = () => {
    img.src = item.image;
    img.dataset.full = "true";
    delete img.dataset.loading;
    updateRendering(card);
  };
  preloader.onerror = () => { delete img.dataset.loading; };
  preloader.src = item.image;
}

function render() {
  const terms = $("filter").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  visible = items.filter(item => (category === "all" || item[category] === true) &&
    terms.every(term => item.caption.toLowerCase().includes(term)));
  document.querySelectorAll("[data-category]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.category === category));
  });
  if (newest) visible.reverse();
  $("newest").setAttribute("aria-pressed", String(newest));
  $("oldest").setAttribute("aria-pressed", String(!newest));
  $("count").textContent = visible.length + " of " + items.length + " images";
  if (observer) observer.disconnect();
  observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      const img = entry.target;
      if (entry.isIntersecting) {
        img.dataset.visible = "true";
        upgrade(img);
      } else {
        delete img.dataset.visible;
      }
    }
  }, {rootMargin:"200px"}) : null;

  const grid = document.createElement("div");
  grid.className = "grid";
  cards = visible.map((item, index) => {
    const link = document.createElement("a");
    link.className = "card";
    link.href = item.image;
    link.item = item;
    link.setAttribute("aria-label", "Enlarge image");
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.width = item.width;
    img.height = item.height;
    img.src = item.thumb;
    img.alt = "";
    link.append(img);
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      $("lightbox").showModal();
      document.body.classList.add("locked");
      show(index);
    });
    return link;
  });
  if (!cards.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No captions match this filter.";
    $("gallery").replaceChildren(empty);
  } else {
    $("gallery").replaceChildren(grid);
    layout();
    if (observer) cards.forEach(card => observer.observe(card.querySelector("img")));
  }
}

function layout() {
  const grid = document.querySelector(".grid");
  if (!grid) return;
  const width = grid.getBoundingClientRect().width;
  lastWidth = width;
  const gap = window.innerWidth <= 700 ? 4 : 6;
  let columns;
  if (width < 600) columns = 1;
  else if (width < 1080) columns = 2;
  else if (width < 1800) columns = 3;
  else if (width < 2800) columns = 4;
  else columns = 5;
  const columnWidth = (width - gap * (columns - 1)) / columns;
  const heights = Array(columns).fill(0);
  for (const card of cards) {
    let column = 0;
    for (let i = 1; i < columns; i++) {
      if (heights[i] < heights[column] - .5) column = i;
    }
    const height = columnWidth / ratio(card.item);
    card.style.left = (column * (columnWidth + gap)).toFixed(2) + "px";
    card.style.top = heights[column].toFixed(2) + "px";
    card.style.width = columnWidth.toFixed(2) + "px";
    card.style.height = height.toFixed(2) + "px";
    heights[column] += height + gap;
    updateRendering(card);
    const img = card.querySelector("img");
    if (img.dataset.visible === "true") upgrade(img);
  }
  grid.style.height = Math.max(0, Math.max(...heights) - gap).toFixed(2) + "px";
  if (grid.childElementCount !== cards.length) {
    const fragment = document.createDocumentFragment();
    cards.forEach(card => fragment.append(card));
    grid.replaceChildren(fragment);
  }
}

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  return Math.max(1, Math.round(bytes / 1024)) + " KB";
}
function fullRendering() {
  const img = $("full");
  const item = visible[current];
  if (!item || !img.naturalWidth || !img.naturalHeight) return;
  const stage = img.parentElement;
  const scale = Math.min(stage.clientWidth / img.naturalWidth, stage.clientHeight / img.naturalHeight);
  rendering(img, item, scale * img.naturalWidth, img.naturalWidth);
}
function show(index) {
  current = index;
  const item = visible[index];
  $("full").src = item.image;
  $("full").alt = item.caption;
  $("lightcaption").textContent = item.caption;
  const details = [
    ["Number", String(item.number).padStart(4, "0")],
    ["Date", item.date],
    ["Time", item.time + " PT"],
    ["Dimensions", item.originalWidth + " × " + item.originalHeight + " px"],
    ["Format", item.format],
    ["File size", formatSize(item.bytes)],
    ["File", item.image.split("/").pop()],
    ["Source collection", item.collection],
    ["Categories", [item.build_set ? "Build set" : "", item.official ? "Official" : ""].filter(Boolean).join(", ") || "Early concepts"]
  ];
  if (item.copies) details.push(["Duplicate copies", String(item.copies)]);
  const list = $("metadata");
  list.replaceChildren();
  for (const [label, value] of details) {
    if (value === undefined || value === null || value === "") continue;
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    list.append(dt, dd);
  }
  $("position").textContent = (index + 1) + " / " + visible.length;
  $("prev").disabled = index === 0;
  $("next").disabled = index === visible.length - 1;
  fullRendering();
}
function move(delta) {
  const next = current + delta;
  if (next >= 0 && next < visible.length) show(next);
}
document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => { category = button.dataset.category; render(); });
});
$("newest").addEventListener("click", () => { newest = true; render(); });
$("oldest").addEventListener("click", () => { newest = false; render(); });
let timer;
$("filter").addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(render, 100);
});
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const grid = document.querySelector(".grid");
    if (grid && Math.abs(grid.getBoundingClientRect().width - lastWidth) > .5) layout();
    fullRendering();
  }, 80);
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
