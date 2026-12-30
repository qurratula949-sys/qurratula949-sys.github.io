const button = document.getElementById("musicButton");
const frame = document.getElementById("musicFrame");

let isPlaying = false;

button.addEventListener("click", function () {
  if (!isPlaying) {
    frame.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: "playVideo",
        args: []
      }),
      "*"
    );

    button.textContent = "Ⅱ";
    button.setAttribute("aria-label", "Jeda musik");
    isPlaying = true;
  } else {
    frame.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: "pauseVideo",
        args: []
      }),
      "*"
    );

    button.textContent = "▶";
    button.setAttribute("aria-label", "Putar musik");
    isPlaying = false;
  }
});
