(() => {
  let activeTooltip;

  function hideTooltip() {
    if (activeTooltip) activeTooltip.hidden = true;
    activeTooltip = undefined;
  }

  document.addEventListener("pointermove", (event) => {
    const country = event.target.closest?.("[data-country-label]");
    const map = country?.closest("[data-country-map]");
    const tooltip = map?.querySelector("[data-country-tooltip]");
    if (!tooltip || event.pointerType === "touch") {
      hideTooltip();
      return;
    }

    if (activeTooltip !== tooltip) hideTooltip();
    activeTooltip = tooltip;
    const label = country.dataset.countryLabel;
    if (tooltip.textContent !== label) tooltip.textContent = label;
    tooltip.hidden = false;

    const bounds = map.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const offset = 12;
    const inset = 4;
    const maxX = Math.max(inset, bounds.width - tooltip.offsetWidth - inset);
    const below = y + offset;
    const top = below + tooltip.offsetHeight <= bounds.height - inset
      ? below
      : y - tooltip.offsetHeight - offset;

    tooltip.style.left = `${Math.min(x + offset, maxX)}px`;
    tooltip.style.top = `${Math.max(inset, top)}px`;
  });

  document.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) hideTooltip();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideTooltip();
  });
  window.addEventListener("blur", hideTooltip);
})();
