import { characters } from './questions.js';

const key = 'oishi:progress:v1';

export function readProgress(storage) {
  try {
    const saved = JSON.parse((storage ?? localStorage).getItem(key));
    return { medals: Array.isArray(saved?.medals) ? saved.medals : [], records: saved?.records ?? {} };
  } catch {
    return { medals: [], records: {} };
  }
}

export function finishGame(config, hits, total, storage) {
  const progress = readProgress(storage);
  const recordKey = [config.mode, config.level, config.character].filter(Boolean).join(':');
  const points = hits * 100;
  progress.records[recordKey] = Math.max(points, progress.records[recordKey] || 0);
  let unlocked = false;
  if (config.mode === 'character' && hits * 5 >= total * 4 && !progress.medals.includes(config.character)) {
    progress.medals.push(config.character);
    unlocked = true;
  }
  try {
    (storage ?? localStorage).setItem(key, JSON.stringify(progress));
    return { unlocked, saved: true };
  } catch {
    return { unlocked, saved: false };
  }
}

export function hasAllMedals(progress) {
  return characters.every(character => progress.medals.includes(character.id));
}

export function rank(hits, total) {
  if (hits === total) return { title: 'Mestre dos Sabores', stars: 3, trophy: true };
  if (hits * 5 >= total * 4) return { title: 'Guardião dos Sabores', stars: 3 };
  if (hits * 5 > total * 2) return { title: 'Explorador dos Sabores', stars: 2 };
  return { title: 'Aprendiz dos Sabores', stars: 1 };
}
