function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildFaviconDataUri(initials) {
  const label = escapeXml((initials || "").trim().slice(0, 3).toUpperCase() || "PF");
  const fontSize = label.length >= 3 ? 19 : 24;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1C2028"/><rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="#2A2F3A" stroke-width="1"/><text x="32" y="40" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${fontSize}" font-weight="700" fill="#C4F56A" text-anchor="middle" letter-spacing="0.5">${label}</text><circle cx="50" cy="16" r="3" fill="#C4F56A"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function upsertMeta(selector, attributes) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

export function syncDocumentMeta(profile) {
  if (typeof document === "undefined" || !profile) return;

  if (profile.siteTitle) {
    document.title = profile.siteTitle;
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: profile.siteTitle,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: profile.siteTitle,
    });
  }

  if (profile.siteDescription) {
    upsertMeta('meta[name="description"]', {
      name: "description",
      content: profile.siteDescription,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: profile.siteDescription,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: profile.siteDescription,
    });
  }

  const siteUrl = typeof profile.siteUrl === "string" ? profile.siteUrl.trim() : "";
  const existingCanonical = document.head.querySelector('link[rel="canonical"]');
  if (siteUrl) {
    const canonical = existingCanonical || document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    canonical.setAttribute("href", siteUrl);
    if (!existingCanonical) document.head.appendChild(canonical);

    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: siteUrl,
    });
  } else if (existingCanonical) {
    existingCanonical.remove();
  }

  if (profile.initials) {
    let icon = document.head.querySelector('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.setAttribute("rel", "icon");
      document.head.appendChild(icon);
    }
    icon.setAttribute("type", "image/svg+xml");
    icon.setAttribute("href", buildFaviconDataUri(profile.initials));
  }
}
