const invitation = document.querySelector('#invitation');
const stage = document.querySelector('#stage');
const envelope = document.querySelector('#envelope');
const seal = document.querySelector('#seal');
const scenes = Array.from(document.querySelectorAll('[data-scene]'));
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function showScene(index) {
  scenes.forEach((scene, position) => { scene.hidden = index !== position; });
  const scene = scenes[index];
  (scene.querySelector('h1, h2') || scene).focus({ preventScroll: true });
  stage.scrollTop = 0;
}

function revealInvitation() {
  envelope.hidden = true;
  stage.inert = false;
  invitation.classList.add('reveal-mark');
  showScene(0);
  setTimeout(() => showScene(1), 6120);
  setTimeout(() => showScene(2), 13420);
}

seal.addEventListener('click', () => {
  seal.disabled = true;
  invitation.classList.add('open');
  if (motion.matches) {
    revealInvitation();
  } else {
    setTimeout(revealInvitation, 1980);
  }
}, { once: true });
