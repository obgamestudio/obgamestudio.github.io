const settings = window.MADEN_SITE;
if (settings?.googlePlayUrl.startsWith("https://play.google.com/store/apps/details?")) {
  document.querySelectorAll("[data-google-play]").forEach(node => {
    const link = document.createElement("a");
    link.href = settings.googlePlayUrl;
    link.className = node.className;
    link.textContent = "Google Play’den indir";
    node.replaceWith(link);
  });
}
if (/^https:\/\/(?:www\.)?instagram\.com\/[a-z0-9._]+\/?$/i.test(settings?.instagramUrl || "")) {
  document.querySelectorAll("[data-support]").forEach(node => {
    const link = document.createElement("a");
    link.href = settings.instagramUrl;
    link.className = "quiet";
    link.textContent = "Instagram’dan destek al";
    node.replaceWith(link);
  });
}
