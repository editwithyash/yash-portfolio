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
$("email").href = "mailto:" + SITE.email;
$("drive").href = SITE.drive;
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9L6 21z"/></svg>';
function showProject(project) {
  $("media").replaceChildren();
  $("player-title").textContent = project.title;
  if (project.video) {
    const video = document.createElement("video");
    video.src = project.video;
    video.controls = true;
    video.playsInline = true;
    $("media").append(video);
  } else if (project.embed) {
    const frame = document.createElement("iframe");
    frame.src = project.embed;
    frame.title = project.title;
    frame.allowFullscreen = true;
    $("media").append(frame);
    if (project.driveId) {
      const link = document.createElement("a");
      link.href = "https://drive.google.com/file/d/" + project.driveId + "/view";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Open in Google Drive ↗";
      $("media").append(link);
    }
  } else {
    const p = document.createElement("p");
    p.textContent = "This is a sample card. Add your video link in data.js.";
    $("media").append(p);
  }
  $("player").showModal();
}
function render(category) {
  $("grid").querySelectorAll("video").forEach(v => { v.pause(); v._observer?.disconnect(); });
  $("grid").replaceChildren();
  const projects = PROJECTS.filter(p => category === CATEGORIES[0] || p.category === category);
  $("empty").hidden = projects.length > 0;
  document.querySelectorAll("#filters button").forEach(b => {
    b.setAttribute("aria-pressed", String(b.textContent === category));
  });
  projects.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    const button = document.createElement("button");
    button.className = "preview";
    button.setAttribute("aria-label", "Play " + p.title);
    const img = document.createElement("img");
    img.src = p.driveId ? "https://drive.google.com/thumbnail?id=" + p.driveId + "&sz=w800" : p.thumbnail;
    img.addEventListener("error", () => { img.src = p.thumbnail; }, { once: true });
    img.alt = "";
    const icon = document.createElement("span");
    icon.className = "play";
    icon.innerHTML = playIcon;
    if (p === PROJECTS[0]) {
      const video = document.createElement("video");
      video.src = p.video;
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
      button.append(video, icon);
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
              video.play().catch(() => {});
            } else video.pause();
          });
        }, {threshold: 0.35});
        observer.observe(video);
        video._observer = observer;
      }
    } else button.append(img, icon);
    button.addEventListener("click", () => showProject(p));
    const title = document.createElement("h3");
    title.textContent = p.title;
    card.append(button, title);
    $("grid").append(card);
  });
}
CATEGORIES.forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  button.addEventListener("click", () => render(category));
  $("filters").append(button);
});
$("close").addEventListener("click", () => $("player").close());
$("player").addEventListener("close", () => $("media").replaceChildren());
$("player").addEventListener("click", e => {
  if (e.target === $("player")) $("player").close();
});
PROJECTS[0].video = "assets/assets/videos/1.mp4";
render(CATEGORIES[0]);
