import { highlightSearchTerm } from "./highlight-search-term.js";

const form = document.querySelector(".paper-search");
const query = form.querySelector("input");
const area = form.querySelector('[name="area"]');
const type = form.querySelector('[name="type"]');
const status = form.querySelector(".search-status");
const clear = form.querySelector(".search-feedback button");
const normalize = (value) => value.toLowerCase().replace(/[’‘]/g, "'").replace(/[-–—]/g, " ");
const papers = Array.from(document.querySelectorAll(".archive .paper"), (paper) => {
  const areas = paper.dataset.areas.split(/,\s*/);
  const text = [paper.dataset.alias, paper.dataset.kind, paper.querySelector(".venue span").title];
  for (const field of paper.querySelectorAll(".venue, h3, .authors")) text.push(field.textContent);
  for (const link of paper.querySelectorAll(".paper-links a")) text.push(link.href);
  return { row: paper.closest("li"), areas, kind: paper.dataset.kind, text: normalize(text.join(" ")) };
});

function filterPapers() {
  const search = query.value.trim().toLowerCase();
  const terms = normalize(search).split(/\s+/);
  let matches = 0;
  for (const { row, areas, kind, text } of papers) {
    row.hidden = (area.value && !areas.includes(area.value)) || (type.value && kind !== type.value) || !terms.every((term) => text.includes(term));
    if (!row.hidden) matches++;
  }
  for (const heading of document.querySelectorAll(".archive h2.bibliography")) {
    const list = heading.nextElementSibling;
    heading.hidden = list.hidden = !list.querySelector("li:not([hidden])");
  }
  status.textContent = "";
  const hasFilters = Boolean(area.value || type.value);
  clear.hidden = !search && !hasFilters;
  clear.textContent = !search ? "Clear filters" : hasFilters ? "Clear all" : "Clear search";
  if (!matches) status.textContent = "No matching publications. Try a different keyword or filter.";
  else if (!clear.hidden) status.textContent = matches === 1 ? "1 publication" : matches + " publications";
  highlightSearchTerm({ search, selector: ".archive .venue, .archive h3, .archive .authors" });
}

let pendingUpdate;

// Individual paper links take priority over filters. Older links such as /publications/#ISCA still work.
function readFilters(event) {
  let hash = location.hash.slice(1);
  try {
    hash = decodeURIComponent(hash);
  } catch {
    // A literal percent sign can be part of a search.
  }
  const target = document.getElementById(hash);
  const paper = target?.matches(".paper");
  if (event && target && !paper) return;
  clearTimeout(pendingUpdate);
  const params = new URLSearchParams(location.search);
  query.value = paper ? "" : (!target && hash) || params.get("q") || "";
  type.value = paper ? "" : params.get("type") || "";
  area.value = paper ? "" : params.get("area") || "";
  filterPapers();
  if (paper) target.scrollIntoView();
}

function updateURL() {
  if (location.protocol === "file:") return;
  const url = new URL(location.href);
  url.hash = "";
  for (const [name, value] of [
    ["q", query.value.trim()],
    ["area", area.value],
    ["type", type.value],
  ]) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  history.replaceState(null, "", url);
}

form.hidden = false;
form.addEventListener("input", (event) => {
  filterPapers();
  clearTimeout(pendingUpdate);
  if (event.target === query) pendingUpdate = setTimeout(updateURL, 160);
  else updateURL();
});
clear.addEventListener("click", () => {
  clearTimeout(pendingUpdate);
  form.reset();
  filterPapers();
  updateURL();
  query.focus();
});
form.addEventListener("submit", (event) => event.preventDefault());
window.addEventListener("hashchange", readFilters);
readFilters();
