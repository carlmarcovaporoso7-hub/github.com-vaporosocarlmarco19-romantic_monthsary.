(() => {
  "use strict";

  const screens = Array.from(document.querySelectorAll(".screen"));
  const heartField = document.getElementById("heart-field");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function showScreen(id) {
    const nextScreen = document.getElementById(id);
    if (!nextScreen || !nextScreen.classList.contains("screen")) return;

    screens.forEach((screen) => {
      const isCurrent = screen === nextScreen;
      screen.hidden = !isCurrent;
      screen.classList.toggle("is-active", isCurrent);
      screen.setAttribute("aria-hidden", String(!isCurrent));
    });
    window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  }

  document.querySelectorAll("[data-screen-target]").forEach((button) => {
    button.addEventListener("click", () => showScreen(button.dataset.screenTarget));
  });

  const nahButton = document.getElementById("nah-button");
  const pleaBox = document.getElementById("plea-box");
  nahButton.addEventListener("click", () => {
    pleaBox.hidden = false;
    nahButton.textContent = "ARE YOU SURE? ♡";
    nahButton.setAttribute("aria-expanded", "true");
    nahButton.classList.add("is-teasing");
    document.querySelector(".welcome-art img").classList.add("kitten-cheer");
  });

  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox-src]").forEach((photo) => {
    photo.addEventListener("click", () => {
      lightboxImage.src = photo.dataset.lightboxSrc;
      lightboxImage.alt = photo.dataset.lightboxAlt;
      lightboxCaption.textContent = photo.dataset.lightboxCaption;
      lightbox.showModal();
    });
  });
  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
  });

  const audio = document.getElementById("song-audio");
  const playButton = document.getElementById("play-button");
  const progressSlider = document.getElementById("progress-slider");
  const volumeSlider = document.getElementById("volume-slider");
  const currentTime = document.getElementById("current-time");
  const durationLabel = document.getElementById("duration");
  const audioStatus = document.getElementById("audio-status");
  const equalizer = document.getElementById("equalizer");
  let audioUnavailable = false;

  audio.volume = Number(volumeSlider.value);

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
  }

  function updatePlaybackState(isPlaying) {
    playButton.classList.toggle("is-playing", isPlaying);
    playButton.setAttribute("aria-label", isPlaying ? "Pause song" : "Play song");
    playButton.title = isPlaying ? "Pause song" : "Play song";
    equalizer.classList.toggle("is-playing", isPlaying);
  }

  function markAudioUnavailable(message) {
    audioUnavailable = true;
    playButton.disabled = true;
    progressSlider.disabled = true;
    audioStatus.textContent = message;
    audioStatus.classList.add("is-error");
    updatePlaybackState(false);
  }

  audio.addEventListener("loadedmetadata", () => {
    if (!Number.isFinite(audio.duration)) return;
    progressSlider.max = String(audio.duration);
    progressSlider.disabled = false;
    durationLabel.textContent = formatTime(audio.duration);
    audioStatus.textContent = "A little song, just for us.";
    audioStatus.classList.remove("is-error");
  });
  audio.addEventListener("timeupdate", () => {
    progressSlider.value = String(audio.currentTime);
    currentTime.textContent = formatTime(audio.currentTime);
  });
  audio.addEventListener("play", () => updatePlaybackState(true));
  audio.addEventListener("pause", () => updatePlaybackState(false));
  audio.addEventListener("ended", () => {
    updatePlaybackState(false);
    progressSlider.value = "0";
    currentTime.textContent = "0:00";
  });
  audio.addEventListener("error", () => {
    markAudioUnavailable(`Couldn't load static/${audio.dataset.songFile}. Check that the file exists and is a valid MP3.`);
  });

  playButton.addEventListener("click", async () => {
    if (audioUnavailable) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        markAudioUnavailable("Your song could not be played. Check that the MP3 file is valid.");
      }
    } else {
      audio.pause();
    }
  });
  progressSlider.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = Number(progressSlider.value);
    }
  });
  volumeSlider.addEventListener("input", () => {
    audio.volume = Number(volumeSlider.value);
  });

  if (!audio.querySelector("source")) {
    markAudioUnavailable(`No MP3 found at static/${audio.dataset.songFile}. Check song_file in config.py.`);
  }

  const envelope = document.getElementById("envelope");
  const openLetterButton = document.getElementById("open-letter-button");
  const letterPaper = document.getElementById("letter-paper");
  const letterHelp = document.getElementById("letter-help");
  openLetterButton.addEventListener("click", () => {
    const isOpen = envelope.classList.toggle("is-open");
    openLetterButton.setAttribute("aria-expanded", String(isOpen));
    openLetterButton.innerHTML = isOpen
      ? "CLOSE LETTER <span aria-hidden=\"true\">♡</span>"
      : "OPEN LETTER <span aria-hidden=\"true\">♡</span>";
    letterPaper.setAttribute("aria-hidden", String(!isOpen));
    letterHelp.textContent = isOpen
      ? "Take your time, LOVEYYY. This one's all yours."
      : "Tap the button and open your little letter.";
  });

  function addFloatingHeart() {
    if (prefersReducedMotion.matches || document.hidden) return;
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.35 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--float-duration", `${11 + Math.random() * 6}s`);
    heart.style.setProperty("--drift", `${Math.round(Math.random() * 100 - 50)}px`);
    heart.style.fontSize = `${11 + Math.random() * 11}px`;
    heartField.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }

  if (!prefersReducedMotion.matches) {
    window.setInterval(addFloatingHeart, 1600);
    addFloatingHeart();
  }
})();
