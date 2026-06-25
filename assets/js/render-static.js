/* Static pages (methodology, about): only need shared nav rendered and the dev
 * switch preserved on internal links. Their copy lives in the HTML. */
import { renderNav, withMode } from "./app.js";

const active = document.body.dataset.page || "";
renderNav(active);

// Keep ?data=dev on any in-page internal links so the dev switch survives.
for (const a of document.querySelectorAll('a[href$=".html"], a[data-internal]')) {
  const href = a.getAttribute("href");
  if (href && !href.startsWith("http")) a.setAttribute("href", withMode(href));
}
