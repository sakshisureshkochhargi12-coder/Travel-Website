const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector("#destination-search");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const searchStatus = document.querySelector(".search-status");
const noResults = document.querySelector(".no-results");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach((card) => {
    const matches = !query || card.dataset.search.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  noResults.hidden = visibleCount > 0;
  searchStatus.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "place" : "places"} found`
    : "Showing all places";
});

searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    destinationCards.forEach((card) => { card.hidden = false; });
    noResults.hidden = true;
    searchStatus.textContent = "";
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  }
});