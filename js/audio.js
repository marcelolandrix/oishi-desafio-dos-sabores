let enabled = false;
let context;
const tunes = {
  click: [480],
  correct: [523, 659, 784],
  incorrect: [523, 440],
  medal: [523, 659, 784, 1047],
  finish: [392, 523, 659, 784],
};
try {
  enabled = localStorage.getItem('oishi:sound') === 'on';
} catch {
  // A preferência continua disponível durante a sessão.
}

export function soundEnabled() {
  return enabled;
}

export function toggleSound() {
  enabled = !enabled;
  try { localStorage.setItem('oishi:sound', enabled ? 'on' : 'off'); } catch {}
  playSound('click');
}

export function playSound(effect) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!enabled || !Audio) return;
  try {
    context ??= new Audio();
    if (context.state === 'suspended' || context.state === 'interrupted') context.resume().catch(() => {});
    tunes[effect].forEach((frequency, index) => {
      const start = context.currentTime + index * 0.095;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.075, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.17);
    });
  } catch {
    // A partida também funciona quando o navegador bloqueia áudio.
  }
}
