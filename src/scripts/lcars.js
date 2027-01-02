// Modified 2026 Jun 20
import { url } from "../utils/helpers.js";


document.addEventListener("touchstart", function () { }, false);
let fixedPanels = [
  document.getElementById("topBtn"),
  document.getElementById("side-menu-fixed-toggler")
];
window.onscroll = function () { window.scrollFunction(); };
function scrollFunction() {
for (const panel of fixedPanels) {
    if (!panel) return;
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      panel.style.display = "block";
    } else {
      panel.style.display = "none";
    }

}}
function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}
function playSoundAndRedirect(audioId, link) {
  var audio = document.getElementById(audioId);
  //Added guardrail
  if (audio) audio.play();

  if (audio) {
    audio.onended = function () {
      if (link) window.location.href = url(link);
    };
  }
}
function goToAnchor(anchorId) {
  window.location.hash = anchorId;
}
function playSound(audioId = "audio4") {
  const audio = document.getElementById(audioId);
  if (audio) audio.play(); //Added guardrail
}
// Accordion drop-down
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    var accordionContent = this.nextElementSibling;
    if (accordionContent.style.maxHeight) {
      accordionContent.style.maxHeight = null;
    } else {
      accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
    }
  });
}
// LCARS keystroke sound (not to be used with hyperlinks)
const LCARSkeystroke = document.getElementById('LCARSkeystroke');
const allPlaySoundButtons = document.querySelectorAll('.playSoundButton');
allPlaySoundButtons.forEach(button => {
  button.addEventListener('click', function () {
    if (!LCARSkeystroke) return;  //Added guardrail
    LCARSkeystroke.pause();
    LCARSkeystroke.currentTime = 0; // Reset to the beginning of the sound
    LCARSkeystroke.play();
  });
});

// Astro bundles scripts as modules, but legacy inline onclick handlers use globals.
window.scrollFunction = scrollFunction;
window.topFunction = topFunction;
window.playSoundAndRedirect = playSoundAndRedirect;
window.goToAnchor = goToAnchor;
window.playSound = playSound;