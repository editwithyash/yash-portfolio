const $ = id => document.getElementById(id);
document.title = SITE.name + " — Video Editor";
$("brand").textContent = SITE.name;
$("service-title").textContent = SITE.serviceTitle;
const serviceCopy = $("service-copy");
const serviceEntries = SITE.services || [];
const cardEntries = serviceEntries.every(copy => typeof copy === "string" && copy.includes(" | "));
serviceCopy.classList.toggle("service-grid", cardEntries);
serviceEntries.forEach(copy => {
  const p = document.createElement("p");
  if (cardEntries) {
    const split = copy.indexOf(" | ");
    const card = document.createElement("article");
    const title = document.createElement("h3");
    card.className = "service-card";
    title.textContent = copy.slice(0, split);
    p.textContent = copy.slice(split + 3);
    card.append(title, p);
    serviceCopy.append(card);
  } else {
    p.textContent = copy;
    serviceCopy.append(p);
  }
});
$("best").textContent = SITE.best;
$("bio").textContent = SITE.bio;
$("email").textContent = SITE.email;
$("email").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(SITE.email);
$("email").target = "_blank";
$("email").rel = "noopener noreferrer";

const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9L6 21z"/></svg>';
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const visiblePreviews = new Set();
const player = $("player");
function syncPreviews() {
  $("grid").querySelectorAll("video").forEach(video => {
    if (visiblePreviews.has(video) && !document.hidden && !player.open && !reducedMotion.matches) {
      if (video.paused) video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
}
const previewObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) visiblePreviews.add(entry.target);
    else visiblePreviews.delete(entry.target);
  });
  syncPreviews();
}, { threshold: 0.35 }) : null;
document.addEventListener("visibilitychange", syncPreviews);
reducedMotion.addEventListener?.("change", syncPreviews);

function showProject(project) {
  $("media").replaceChildren();
  $("player-title").textContent = project.title;
  if (project.video) {
    const video = document.createElement("video");
    video.src = project.video;
    video.controls = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = "auto";
    video.style.cssText = "width:100%;max-height:72vh;object-fit:contain;background:#000";
    $("media").append(video);
    player.showModal();
    syncPreviews();
    video.play().catch(() => {});
  } else if (project.embed) {
    const frame = document.createElement("iframe");
    frame.src = project.embed;
    frame.title = project.title;
    frame.allowFullscreen = true;
    $("media").append(frame);
    player.showModal();
    syncPreviews();
  }
}

function render(category) {
  previewObserver?.disconnect();
  $("grid").querySelectorAll("video").forEach(v => { v.pause(); v.removeAttribute("src"); v.load(); });
  visiblePreviews.clear();
  $("grid").replaceChildren();
  const projects = PROJECTS.filter(p => category === CATEGORIES[0] || p.category === category);
  $("empty").hidden = projects.length > 0;
  document.querySelectorAll("#filters button").forEach(b => {
    b.setAttribute("aria-pressed", String(b.textContent === category));
  });
  const portraitFiles = new Set(["assets/preview-motion-01.mp4", "assets/preview-motion-02.mp4", "assets/preview-ai-edit.mp4", "assets/preview-sfx.mp4"]);
  const verticalGrid = document.createElement("div"); verticalGrid.className = "portrait-grid";
  const horizontalGrid = document.createElement("div"); horizontalGrid.className = "landscape-grid";
  $("grid").append(verticalGrid, horizontalGrid);
  projects.forEach(p => {
    const card = document.createElement("article");
    const isPortrait = portraitFiles.has(p.preview);
    card.className = "card";
    const button = document.createElement("button");
    button.className = "preview" + (isPortrait ? " portrait" : "");
    button.setAttribute("aria-label", "Play " + p.title);
    const img = document.createElement("img");
    img.src = p.thumbnail;
    img.alt = "";
    const icon = document.createElement("span");
    icon.className = "play";
    icon.innerHTML = playIcon;
    if (p.video) {
      const video = document.createElement("video");
      video.defaultMuted = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      video.poster = p.thumbnail;
      video.src = p.preview || p.video;
      video.addEventListener("loadedmetadata", () => button.classList.toggle("portrait", video.videoHeight > video.videoWidth));
      video.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
      video.setAttribute("aria-hidden", "true");
      video.addEventListener("error", () => {
        visiblePreviews.delete(video);
        previewObserver?.unobserve(video);
        video.replaceWith(img);
      }, {once:true});
      button.append(video);
      if (previewObserver) previewObserver.observe(video);
      else visiblePreviews.add(video);
    } else {
      button.append(img);
    }
    button.addEventListener("click", () => showProject(p));
    const title = document.createElement("h3");
    title.textContent = p.title;
    card.append(button, title);
    (isPortrait ? verticalGrid : horizontalGrid).append(card);
  });
  syncPreviews();
}
CATEGORIES.forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  button.addEventListener("click", () => render(category));
  $("filters").append(button);
});
$("close").addEventListener("click", () => player.close());
player.addEventListener("close", () => {
  $("media").querySelectorAll("video").forEach(v => { v.pause(); v.removeAttribute("src"); v.load(); });
  $("media").replaceChildren();
  syncPreviews();
});
player.addEventListener("click", e => {
  if (e.target === player) player.close();
});
render(CATEGORIES[0]);





