const overlay = document.getElementById("project-overlay");
const overlayContent = document.getElementById("overlay-content");
const closeButton = document.getElementById("overlay-close");
const videoOverlay = document.getElementById("video-overlay");
const videoFrame = document.getElementById("video-frame");
const videoCloseButton = document.getElementById("video-close");
let lastTrigger = null;
let lastVideoTrigger = null;

function openProject(projectId, trigger) {
  const template = document.getElementById(`detail-${projectId}`);
  if (!template) return;
  lastTrigger = trigger;
  overlayContent.innerHTML = template.innerHTML;
  overlay.hidden = false;
  overlay.classList.add("open");
  closeButton.focus();
}

function closeProject() {
  closeVideo();
  overlay.classList.remove("open");
  overlay.hidden = true;
  overlayContent.innerHTML = "";
  if (lastTrigger) lastTrigger.focus();
}

function videoSrc(type, id) {
  if (type === "youtube") {
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  return `https://drive.google.com/file/d/${id}/preview`;
}

function openVideo(type, id, trigger) {
  lastVideoTrigger = trigger;
  videoFrame.src = videoSrc(type, id);
  videoOverlay.hidden = false;
  videoOverlay.classList.add("open");
  videoCloseButton.focus();
}

function closeVideo() {
  if (!videoOverlay.classList.contains("open")) return;
  videoOverlay.classList.remove("open");
  videoOverlay.hidden = true;
  videoFrame.src = "";
  if (lastVideoTrigger) lastVideoTrigger.focus();
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project, button));
});

overlayContent.addEventListener("click", (event) => {
  const thumb = event.target.closest("[data-video-id]");
  if (!thumb) return;
  openVideo(thumb.dataset.videoType, thumb.dataset.videoId, thumb);
});

closeButton.addEventListener("click", closeProject);
videoCloseButton.addEventListener("click", closeVideo);
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeProject();
});
videoOverlay.addEventListener("click", (event) => {
  if (event.target === videoOverlay) closeVideo();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (videoOverlay.classList.contains("open")) {
    closeVideo();
    return;
  }
  if (overlay.classList.contains("open")) closeProject();
});
