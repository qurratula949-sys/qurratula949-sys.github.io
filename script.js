// ===================================
// YUNAAA PERSONAL WEBSITE
// JavaScript Interaction
// ===================================


// 1. YOUTUBE MUSIC PLAYER

let player;
let isPlaying = false;

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

// Load YouTube IFrame API
const youtubeScript = document.createElement("script");

youtubeScript.src = "https://www.youtube.com/iframe_api";

document.body.appendChild(youtubeScript);


// YouTube API Ready
function onYouTubeIframeAPIReady() {

  player = new YT.Player("youtube-player", {

    height: "200",
    width: "300",

    videoId: "-5q5mZbe3V8",

    playerVars: {
      playsinline: 1,
      controls: 1,
      rel: 0
    },

    events: {

      onReady: function () {
        musicToggle.disabled = false;
      },

      onStateChange: function (event) {

        if (event.data === YT.PlayerState.PLAYING) {

          isPlaying = true;

          musicIcon.textContent = "Ⅱ";

          musicToggle.setAttribute(
            "aria-label",
            "Pause music"
          );

        }

        else if (
          event.data === YT.PlayerState.PAUSED ||
          event.data === YT.PlayerState.ENDED
        ) {

          isPlaying = false;

          musicIcon.textContent = "▶";

          musicToggle.setAttribute(
            "aria-label",
            "Play music"
          );

        }

      }

    }

  });

}


// Play and Pause Button
musicToggle.disabled = true;

musicToggle.addEventListener("click", function () {

  if (!player) return;

  if (isPlaying) {

    player.pauseVideo();

  } else {

    player.playVideo();

  }

});


// 2. SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function (event) {

    const target = document.querySelector(
      this.getAttribute("href")
    );

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});


// 3. NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

  if (window.scrollY > 50) {

    navbar.classList.add("scrolled");

  } else {

    navbar.classList.remove("scrolled");

  }

});


// 4. REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".about-box, .timeline-item, .dream-content, .contact-card"
);

const observer = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.15
  }

);

revealElements.forEach(element => {

  element.classList.add("reveal");

  observer.observe(element);

});

