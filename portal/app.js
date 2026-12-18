const fallbackManifest = { product: "BuckUp", version: "1.0.0", status: "not-published", mandatory: false, releaseNotes: [], artifacts: {} };
const cards = {
  ios: ["iPhone & iPad", "IPA · SideStore", "Installation via la source BuckUp Official."],
  android: ["Android", "APK · installation directe", "Nécessite l’autorisation d’installer depuis cette source."],
  web: ["Navigateur", "Web · PWA", "Disponible dès que le portail Web est publié."]
};
async function loadManifest() {
  const paths = ["../distribution/manifest.json", "./distribution/manifest.json"];
  for (const path of paths) { try { const response = await fetch(path, { cache: "no-store" }); if (response.ok) return await response.json(); } catch {} }
  return fallbackManifest;
}
function render(manifest) {
  document.querySelector("#version").textContent = manifest.version || "—";
  document.querySelector("#release-status").textContent = manifest.status === "stable" ? "Stable" : "Préparation";
  document.querySelector("#release-note").textContent = (manifest.releaseNotes || []).join(" · ");
  document.querySelector("#downloads-grid").innerHTML = Object.entries(cards).map(([key, card]) => {
    const artifact = manifest.artifacts?.[key] || {};
    const available = Boolean(artifact.available && artifact.url);
    return `<article class="download"><div><p class="eyebrow">${card[1]}</p><h3>${card[0]}</h3><p>${card[2]}</p></div><a class="button ${available ? "primary" : "disabled"}" ${available ? `href="${artifact.url}" download` : "aria-disabled=\"true\""}>${available ? "Télécharger" : "Bientôt disponible"}</a></article>`;
  }).join("");
}
loadManifest().then(render);
