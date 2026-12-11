// The navigation and email link also work with JavaScript disabled.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  const narrowScreen = window.matchMedia("(max-width: 760px)");
  menuButton.hidden = false;
  document.querySelector(".site-header").classList.add("menu-enhanced");

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a") && narrowScreen.matches) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  narrowScreen.addEventListener("change", closeMenu);
}

const emailLink = document.querySelector("[data-email]");
const copyButton = document.querySelector("[data-copy-email]");

if (emailLink && copyButton && navigator.clipboard) {
  const status = document.querySelector(".copy-status");
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const address = emailLink.getAttribute("href").slice("mailto:".length);
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = "Email copied.";
    } catch {
      status.textContent = "Copy the address from the link above.";
      emailLink.focus();
    }
  });
}

const filters = document.querySelector(".project-filters");

if (filters) {
  const buttons = filters.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".project-card");
  const filterStatus = filters.querySelector("[data-filter-status]");
  filters.hidden = false;

  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("[data-filter]");
    if (!selected) return;
    const category = selected.dataset.filter;

    for (const button of buttons) button.setAttribute("aria-pressed", String(button === selected));
    let visibleCount = 0;
    for (const card of cards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) visibleCount += 1;
    }
    filterStatus.textContent = visibleCount === 1 ? "1 project shown." : `${visibleCount} projects shown.`;
  });
}
