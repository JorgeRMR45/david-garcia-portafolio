
const transition = document.getElementById("page-transition");
const transitionText = document.getElementById("transition-text");

const BASE_PATH = "/david-garcia/";

function goTo(url, label) {
  if (!transition) {
    window.location.href = BASE_PATH + url;
    return;
  }

  if (transitionText && label) {
    transitionText.textContent = label.toUpperCase();
  }

  gsap.to(transition, {
    y: "0%",
    duration: 0.6,
    ease: "power2.inOut",
    onComplete: () => {
      window.location.href = BASE_PATH + url;
    }
  });
}

window.addEventListener("load", () => {
  if (!transition) return;

  gsap.set(transition, { y: "0%" });

  gsap.to(transition, {
    y: "100%",
    duration: 0.6,
    ease: "power2.inOut",
    delay: 0.2
  });
});
