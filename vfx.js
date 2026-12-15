// Keep the GIF headers, palettes, and first image block, then add a GIF trailer.
function firstFrameGif(bytes) {
  const signature = String.fromCharCode(...bytes.subarray(0, 6));
  if (bytes.length < 13 || !["GIF87a", "GIF89a"].includes(signature)) {
    throw new Error("The preview file is not a GIF.");
  }

  function paletteSize(flags) {
    return flags & 0x80 ? 3 * (2 ** ((flags & 7) + 1)) : 0;
  }

  function skipSubBlocks(start) {
    let offset = start;
    while (offset < bytes.length) {
      const length = bytes[offset++];
      if (length === 0) return offset;
      offset += length;
    }
    throw new Error("The GIF data ends early.");
  }

  let offset = 13 + paletteSize(bytes[10]);
  while (offset < bytes.length) {
    const block = bytes[offset++];
    if (block === 0x21) {
      offset = skipSubBlocks(offset + 1);
    } else if (block === 0x2c && offset + 9 < bytes.length) {
      const imageData = offset + 9 + paletteSize(bytes[offset + 8]);
      const end = skipSubBlocks(imageData + 1);
      return new Blob([bytes.subarray(0, end), Uint8Array.of(0x3b)], {
        type: "image/gif",
      });
    } else {
      break;
    }
  }
  throw new Error("No complete GIF frame was found.");
}

function setUpPreview(button) {
  const still = button.querySelector(".gif-still");
  const status = button.querySelector(".preview-status");
  let gif;
  let live;
  let playbackUrl;
  let wantsPlayback = false;

  function play() {
    wantsPlayback = true;
    if (!gif || live) return;

    const animation = new Image();
    live = animation;
    animation.className = "gif-live";
    animation.alt = "";
    animation.addEventListener("load", () => {
      if (live === animation) button.classList.add("is-playing");
    }, { once: true });
    playbackUrl = URL.createObjectURL(gif);
    button.append(animation);
    animation.src = playbackUrl;
  }

  function stop() {
    wantsPlayback = false;
    button.classList.remove("is-playing");
    if (live) {
      live.remove();
      URL.revokeObjectURL(playbackUrl);
      live = null;
    }
  }

  async function loadPreview() {
    try {
      const response = await fetch(button.dataset.gif);
      if (!response.ok) throw new Error("The GIF could not be loaded.");
      const buffer = await response.arrayBuffer();
      const stillUrl = URL.createObjectURL(firstFrameGif(new Uint8Array(buffer)));
      try {
        still.src = stillUrl;
        await still.decode();
      } finally {
        URL.revokeObjectURL(stillUrl);
      }
      gif = new Blob([buffer], { type: "image/gif" });
      if (wantsPlayback) play();
    } catch {
      still.remove();
      status.textContent = "preview unavailable";
    }
  }

  button.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") play();
  });
  button.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") stop();
  });
  button.addEventListener("focus", () => {
    if (button.matches(":focus-visible")) play();
  });
  button.addEventListener("blur", stop);
  button.addEventListener("click", (event) => {
    const destination = button.dataset.url.trim();
    if (destination) {
      window.location.assign(destination);
    } else if (event.pointerType === "mouse" && button.matches(":hover")) {
      return;
    } else if (wantsPlayback) {
      stop();
    } else {
      play();
    }
  });

  loadPreview();
}

function showIntro() {
  const intro = document.querySelector(".gallery-intro");
  let closing = false;

  function dismiss() {
    if (closing) return;
    closing = true;
    // Restart the exit fade even if the entry animation is still running.
    intro.classList.add("is-closing");
    const fade = intro.getAnimations().find((animation) =>
      animation.animationName === "intro-fade-out"
    );
    function close() {
      intro.close();
      window.removeEventListener("keydown", onKey, true);
    }
    if (fade) fade.finished.then(close, close);
    else close();
  }

  function onKey(event) {
    event.preventDefault();
    event.stopPropagation();
    dismiss();
  }

  intro.addEventListener("click", dismiss);
  window.addEventListener("keydown", onKey, true);
  intro.showModal();
}

document.querySelectorAll(".gallery-preview").forEach(setUpPreview);
showIntro();
