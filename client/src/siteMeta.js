import { imgUrl } from "./api";

const DEFAULT_TITLE = "Fitsum Erbaye | Portfolio";

export function applySiteMeta(s) {
  if (!s || typeof s !== "object") return;
  document.title = s.site_title || DEFAULT_TITLE;

  // remove old icon links and add a fresh one (Chrome caches tab icons hard)
  document.querySelectorAll("link[rel~='icon']").forEach((el) => el.remove());
  if (s.favicon) {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.href = `${imgUrl(s.favicon)}?v=${Date.now()}`;
    document.head.appendChild(link);
  }
}