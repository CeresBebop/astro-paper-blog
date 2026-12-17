/**
 * Vanilla tag filter shared by the Notes and Projects listing pages.
 * Markup contract:
 *   [data-filter-root] contains
 *     [data-filter-tag] buttons (empty value = "All")
 *     [data-filter-item][data-tags="astro|typescript"] items
 *     optional [data-filter-count], [data-filter-empty]
 */
export function initCollectionFilters(): void {
  document
    .querySelectorAll<HTMLElement>("[data-filter-root]")
    .forEach((root) => {
      if (root.dataset.filterReady === "true") return;
      root.dataset.filterReady = "true";

      const buttons = Array.from(
        root.querySelectorAll<HTMLButtonElement>("[data-filter-tag]"),
      );
      const items = Array.from(
        root.querySelectorAll<HTMLElement>("[data-filter-item]"),
      );
      const count = root.querySelector<HTMLElement>("[data-filter-count]");
      const empty = root.querySelector<HTMLElement>("[data-filter-empty]");
      const active = new Set<string>();

      const apply = () => {
        let shown = 0;
        items.forEach((item) => {
          const tags = (item.dataset.tags || "")
            .split("|")
            .map((tag) => tag.trim().toLowerCase())
            .filter(Boolean);
          const match =
            active.size === 0 ||
            Array.from(active).every((tag) => tags.includes(tag));
          item.hidden = !match;
          if (match) shown += 1;
        });

        buttons.forEach((button) => {
          const tag = (button.dataset.filterTag || "").trim().toLowerCase();
          const on = tag === "" ? active.size === 0 : active.has(tag);
          button.classList.toggle("is-active", on);
          button.setAttribute("aria-pressed", String(on));
        });

        if (count) {
          count.textContent =
            active.size === 0
              ? `Showing ${shown} of ${items.length}`
              : `Showing ${shown} of ${items.length} · ${active.size} tag${
                  active.size > 1 ? "s" : ""
                }`;
        }
        if (empty) empty.hidden = shown !== 0;
      };

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const tag = (button.dataset.filterTag || "").trim().toLowerCase();
          if (!tag) {
            active.clear();
          } else if (active.has(tag)) {
            active.delete(tag);
          } else {
            active.add(tag);
          }
          apply();
        });
      });

      apply();
    });
}
