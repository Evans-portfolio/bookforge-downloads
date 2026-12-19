const audio = document.querySelector("audio");
const play = document.querySelector("#play");
const output = document.querySelector("output");
function waveform(selector, count) {
  const container = document.querySelector(selector);
  for (let n = 0; n < count; n++) {
    const bar = document.createElement("i");
    const height = Math.abs(Math.sin(n * 0.19) * Math.cos(n * 1.36));
    bar.style.height = 10 + 90 * height + "%";
    if (selector === ".waves")
      bar.style.opacity = Math.min(n, count - n, 20) / 25;
    container.append(bar);
  }
  return [...container.children];
}
waveform(".waves", 95);
const bars = waveform("#wave", 49);
play.onclick = async () => {
  if (!audio.paused) return audio.pause();
  try {
    await audio.play();
  } catch {
    output.textContent = "Audio unavailable";
  }
};
audio.onplay = audio.onpause = () => {
  play.setAttribute(
    "aria-label",
    (audio.paused ? "Play" : "Pause") + " instrumental sample",
  );
  play
    .querySelector("path")
    .setAttribute(
      "d",
      audio.paused ? "M7 4v16l13-8Z" : "M6 4h4v16H6zM14 4h4v16h-4z",
    );
};
audio.ontimeupdate = () => {
  output.textContent =
    "0:" + String(Math.floor(audio.currentTime)).padStart(2, "0");
  bars.forEach((bar, n) => {
    bar.style.color =
      n / bars.length < audio.currentTime / audio.duration
        ? "var(--copper)"
        : "";
  });
};

const dialog = document.querySelector("dialog");
if (document.body.hasAttribute("data-local-test")) {
  document.querySelector(".copy small").textContent =
    "Apple silicon · Test build · DMG";
  document.querySelector("#notice").textContent =
    "Apple silicon only. This local test build is ad hoc signed and has not been notarized by Apple. macOS may block it. Please wait for the verified release for everyday use.";
  dialog.querySelector("a").hidden = false;
}
const releases =
  "https://github.com/Evans-portfolio/bookforge-downloads/releases";
async function checkDownloads() {
  const notice = document.querySelector("#notice");
  const link = dialog.querySelector("a");
  link.removeAttribute("download");
  link.href = releases;
  link.textContent = "View official releases";
  link.hidden = false;
  notice.textContent = "Checking for the latest Apple silicon release…";
  try {
    const response = await fetch(
      "https://api.github.com/repos/Evans-portfolio/bookforge-downloads/releases/latest",
      { signal: AbortSignal.timeout(5000) },
    );
    if (response.status === 404) {
      notice.textContent = "The first signed and notarized release is pending.";
      return;
    }
    if (!response.ok) throw Error();
    const release = await response.json();
    const name = "BookForge-arm64.dmg";
    if (
      release.draft ||
      release.prerelease ||
      !/^v\d+\.\d+\.\d+$/.test(release.tag_name) ||
      ![name, name + ".sha256"].every((file) =>
        release.assets.some(
          (a) => a.name === file && a.state === "uploaded" && a.size > 0,
        ),
      )
    )
      throw Error();
    notice.textContent =
      "BookForge " + release.tag_name + " for Apple silicon Macs";
    link.textContent = "Download macOS installer";
    link.href = releases + "/download/" + release.tag_name + "/" + name;
    document.querySelector(".copy small").textContent =
      "Apple silicon · DMG · " + release.tag_name;
  } catch {
    notice.textContent = "Check GitHub for current downloads and checksums.";
  }
}
document.querySelectorAll(".download").forEach((button) => {
  button.onclick = () => {
    dialog.showModal();
    if (!document.body.hasAttribute("data-local-test")) checkDownloads();
  };
});
