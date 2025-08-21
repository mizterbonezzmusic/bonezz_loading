const audio = document.getElementById('music');
const muteBtn = document.getElementById('muteBtn');
const volume = document.getElementById('volume');

function setIcon() {
  muteBtn.textContent = audio.muted || audio.volume === 0 ? '🔇' : '🔊';
}

function tryPlay() {
  audio.volume = parseFloat(volume.value || '0.6');
  audio.play().then(setIcon).catch(() => {
    const onUser = () => { audio.play().then(setIcon); window.removeEventListener('pointerdown', onUser); };
    window.addEventListener('pointerdown', onUser);
  });
}

muteBtn.addEventListener('click', () => {
  audio.muted = !audio.muted;
  setIcon();
});

volume.addEventListener('input', () => {
  audio.volume = parseFloat(volume.value);
  if (audio.volume > 0) audio.muted = false;
  setIcon();
});

document.addEventListener('DOMContentLoaded', tryPlay);
