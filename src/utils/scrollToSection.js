export const HEADER_OFFSET = 84;

export function scrollToSection(hrefOrId) {
  const id = String(hrefOrId || "").replace(/^#/, "");
  if (!id) return false;

  const target = document.getElementById(id);
  if (target) {
    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    return true;
  }

  if (id === "inicio") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  return false;
}

export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}
