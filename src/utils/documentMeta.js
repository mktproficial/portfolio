function buildFaviconDataUri() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="g" x1="12%" y1="10%" x2="88%" y2="90%"><stop offset="0%" stop-color="#D900FF"/><stop offset="50%" stop-color="#9A2EFF"/><stop offset="100%" stop-color="#D900FF"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#050507"/><rect x="1" y="1" width="62" height="62" rx="13" stroke="#221530" stroke-width="1.5"/><polygon points="32,12 49.3,22 49.3,42 32,52 14.7,42 14.7,22" stroke="url(#g)" stroke-width="4.5" stroke-linejoin="miter"/></svg>`;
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
    icon.setAttribute("href", buildFaviconDataUri());
  }
}
