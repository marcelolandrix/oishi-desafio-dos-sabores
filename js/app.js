import { characters, levels, drawQuestions } from './questions.js';
import { finishGame, hasAllMedals, rank, readProgress } from './achievements.js';
import { playSound, soundEnabled, toggleSound } from './audio.js';

const screen = document.querySelector('#screen');
const sound = document.querySelector('#sound');
const hostById = Object.fromEntries(characters.map(character => [character.id, character]));
const artStatus = new Map();
const officialArtwork = fetch('./assets/artwork.json')
  .then(response => response.ok ? response.json() : [])
  .then(paths => new Set(paths.map(path => './assets/' + path)))
  .catch(() => new Set());
let game;
let pending;

const modes = [
  { id: 'adventure', icon: '✦', name: 'Aventura dos Sabores', description: '10 perguntas com toda a turma.' },
  { id: 'character', icon: '✿', name: 'Escolha seu personagem', description: '5 perguntas sobre a especialidade do seu personagem.' },
  { id: 'comic', icon: '▤', name: 'Desafio do Gibi', description: '10 perguntas sobre O mistério do sabor desaparecido.' },
];

function art(file, label, fallback, className = '') {
  return `<div class="art ${className}" data-art="./assets/${file}" data-alt="${label}">${fallback}</div>`;
}

function teamArt() {
  return art('characters/turma-completa.png', 'Ilustração da Turma do Oishi-kun', `
    <div class="ornament" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✧</i></div>
    <div class="art-plaque"><span aria-hidden="true">✿</span><strong>Turma do<br>Oishi-kun</strong><small>日本 <b>✦</b> BRASIL</small></div>
    <div class="team-gallery" role="group" aria-label="Retratos da Turma do Oishi-kun">${characters.map(characterArt).join('')}</div>
    <div class="art-names">${characters.map(host => `<span>${host.name}</span>`).join('')}</div>`, 'team-art');
}

function characterArt(host) {
  return art(`characters/${host.id}.png`, `Ilustração de ${host.name}`,
    `<span aria-hidden="true">${host.icon}</span><strong>${host.name}</strong>`, `portrait tone-${host.color}`);
}

function loadArtwork(root) {
  root.querySelectorAll('[data-art]').forEach(holder => {
    const { art: preferred, alt } = holder.dataset;
    if (!artStatus.has(preferred)) {
      artStatus.set(preferred, officialArtwork.then(paths => {
        const alternate = preferred.replace(/\.png$/, '.webp');
        const src = [preferred, alternate].find(path => paths.has(path));
        if (!src) return null;
        return new Promise(resolve => {
          const image = new Image();
          image.onload = () => resolve(src);
          image.onerror = () => resolve(null);
          image.src = src;
        });
      }));
    }
    artStatus.get(preferred).then(src => {
      if (!src || !holder.isConnected) return;
      const image = new Image();
      image.alt = alt;
      image.src = src;
      holder.classList.add('has-art');
      holder.replaceChildren(image);
      if (holder.parentElement.classList.contains('team-gallery')) {
        holder.closest('.team-art').classList.add('has-gallery');
      }
    });
  });
}

function render(html, focus = true) {
  screen.innerHTML = html;
  loadArtwork(screen);
  if (focus) {
    screen.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

const heading = title => `<h1 tabindex="-1">${title}</h1>`;
const button = (label, action, style = 'secondary', content = '') =>
  `<button class="button ${style}" data-action="${action}">${content}${label}</button>`;

function home(focus) {
  render(`<section class="hero">
    <div class="hero-copy">
      <div class="eyebrow"><span aria-hidden="true">✦</span> DO JAPÃO AO MARANHÃO</div>
      <h1 tabindex="-1">Desafio dos<br> <em>Sabores<span aria-hidden="true">.</span></em></h1>
      <p>Uma aventura deliciosa espera por você!</p>
      ${button('JOGAR', 'modes', 'primary', '<span aria-hidden="true">▶</span>')}
      <div class="hero-links">
        ${button('Conheça a Turma', 'team', 'secondary', '<span aria-hidden="true">✿</span>')}
        ${button('Minhas Conquistas', 'book', 'secondary', '<span aria-hidden="true">☆</span>')}
      </div>
    </div>
    ${teamArt()}
  </section>
  <section class="flavors" aria-label="Categorias">
    ${characters.map(host => `<div class="flavor tone-${host.color}"><span aria-hidden="true">${host.icon}</span><strong>${host.theme}</strong></div>`).join('')}
  </section>`, focus);
}

function page(title, body, description = '', back = 'home', backLabel = 'Voltar ao início') {
  render(`<section class="page"><button class="back" data-action="${back}">${backLabel}</button>
    ${heading(title)}${description ? `<p class="intro">${description}</p>` : ''}${body}</section>`);
}

function chooseMode() {
  page('Como vamos jogar?', `<div class="choice-grid">${modes.map(mode => `
    <button class="choice" data-action="mode:${mode.id}"><span aria-hidden="true">${mode.icon}</span>
    <strong>${mode.name}</strong><small>${mode.description}</small></button>`).join('')}</div>`);
}

function chooseLevel() {
  page('Escolha seu nível', `<div class="choice-grid">${levels.map(level => `
    <button class="choice" data-action="level:${level.id}"><span aria-hidden="true">${level.icon}</span>
    <strong>${level.name}</strong><small>${level.ages}</small></button>`).join('')}</div>`,
    'Você pode jogar no nível que quiser.', pending.source, pending.backLabel);
}

function showTeam(selecting = false) {
  page(selecting ? 'Escolha seu personagem' : 'Conheça a Turma', `<div class="team-grid">${characters.map(host => `
    <article class="character-card">
      ${characterArt(host)}
      <div class="card-body"><h2>${host.name}</h2><p class="character-title">${host.title}</p>
      <p><strong>Personalidade</strong><br>${host.personality}</p>
      <p><strong>Especialidade</strong><br>${host.specialty}</p><p>${host.bio}</p>
      ${button('Jogar com este personagem', `host:${host.id}:${selecting ? 'select' : 'team'}`)}
      </div>
    </article>`).join('')}</div>`, '', selecting ? 'modes' : 'home', selecting ? 'Voltar aos modos' : 'Voltar ao início');
}

function showBook() {
  const progress = readProgress();
  const count = characters.filter(host => progress.medals.includes(host.id)).length;
  const record = Math.max(0, ...Object.values(progress.records));
  page('Livro dos Sabores', `
    <div class="book-summary"><strong>${count} de 5 medalhas</strong><span>Recorde neste dispositivo: ${record} pontos</span></div>
    ${hasAllMedals(progress) ? '<p class="book-title">🏆 Guardião do Livro dos Sabores</p>' : ''}
    <div class="medals">${characters.map(host => {
      const unlocked = progress.medals.includes(host.id);
      return `<article class="medal ${unlocked ? 'unlocked' : ''} tone-${host.color}">
        <span class="medal-icon" aria-hidden="true">${unlocked ? host.icon : '☆'}</span>
        <h2>${host.medal}</h2><span>${unlocked ? 'Conquistada' : 'A desbloquear'}</span>
        ${button(host.name, `host:${host.id}:book`)}
      </article>`;
    }).join('')}</div>`, 'Acerte pelo menos 4 de 5 perguntas em uma partida com cada personagem para ganhar a medalha dele.');
}

function start(config) {
  game = { config, questions: drawQuestions(config), index: 0, hits: 0, answered: false };
  showQuestion();
}

const safe = text => text.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function showQuestion() {
  const question = game.questions[game.index];
  const host = hostById[question.character];
  const number = game.index + 1;
  const total = game.questions.length;
  const theme = game.config.mode === 'comic' ? 'O mistério do sabor desaparecido' : host.specialty;
  render(`<section class="quiz page">
    <div class="quiz-top"><span>Pergunta ${number} de ${total}</span><strong id="points">${game.hits * 100} pontos</strong></div>
    <progress aria-label="Progresso da partida" max="${total}" value="${number}"></progress>
    <div class="quiz-layout"><aside>${characterArt(host)}<div><strong class="host-name">${host.name}</strong><p>${theme}</p></div></aside>
    <div class="quiz-content">${heading(safe(question.prompt))}
    <div class="answers">${question.options.map((option, index) => `
      <button class="answer" data-action="answer:${index}"><span class="letter" aria-hidden="true">${'ABC'[index]}</span>
      <span>${safe(option)}</span><span class="answer-status"></span></button>`).join('')}</div>
    <div id="feedback" role="status"></div>
    <div class="next-row" id="next"></div></div></div>
  </section>`);
}

function answer(index) {
  if (game.answered) return;
  game.answered = true;
  const question = game.questions[game.index];
  const correct = question.options[index] === question.correct;
  game.hits += Number(correct);
  playSound(correct ? 'correct' : 'incorrect');
  screen.querySelector('#points').textContent = `${game.hits * 100} pontos`;
  screen.querySelectorAll('.answer').forEach((element, optionIndex) => {
    // Mantém o foco na alternativa até a criança avançar.
    element.setAttribute('aria-disabled', 'true');
    element.tabIndex = -1;
    if (question.options[optionIndex] === question.correct) {
      element.classList.add('correct');
      element.querySelector('.answer-status').textContent = '✓ Correta';
    } else if (optionIndex === index) {
      element.classList.add('chosen');
      element.querySelector('.answer-status').textContent = 'Sua resposta';
    }
  });
  const feedback = screen.querySelector('#feedback');
  feedback.className = correct ? 'feedback good' : 'feedback';
  feedback.innerHTML = `<strong>${correct ? `<span class="gold" aria-hidden="true">★</span> ${hostById[question.character].cheer}` : 'Boa tentativa! Vamos aprender juntos.'}</strong>
    <p>${correct ? '' : `Resposta correta: <b>${safe(question.correct)}</b>. `}${safe(question.explanation)}</p>`;
  screen.querySelector('#next').innerHTML = button(
    game.index + 1 === game.questions.length ? 'Ver resultado' : 'Próxima pergunta', 'next', 'primary');
}

function result() {
  const total = game.questions.length;
  const { title, stars, trophy } = rank(game.hits, total);
  const { unlocked, saved } = finishGame(game.config, game.hits, total);
  playSound(unlocked ? 'medal' : 'finish');
  const confetti = Array.from({ length: 24 }, (_, index) =>
    `<i style="--x:${(index * 37) % 100}%;--delay:${index % 7 * 0.09}s;--c:${['#D71920','#F2B132','#328C39','#1E3E8C'][index % 4]}"></i>`).join('');
  render(`<section class="page result">
    <div class="confetti" aria-hidden="true">${confetti}</div>
    ${teamArt()}<div class="result-copy">
    <span class="stars ${trophy ? 'perfect' : ''}" role="img" aria-label="${stars} de 3 estrelas${trophy ? ' douradas e troféu' : ''}">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}${trophy ? ' 🏆' : ''}</span>
    ${heading(title)}
    <div class="result-points">${game.hits * 100} pontos</div><p>${game.hits} de ${total} respostas corretas</p>
    ${unlocked ? `<p class="book-title">✦ ${hostById[game.config.character].medal} desbloqueada!</p>` : ''}
    ${unlocked && saved && hasAllMedals(readProgress()) ? '<p class="book-title">🏆 Guardião do Livro dos Sabores</p>' : ''}
    ${saved ? '' : '<p>O navegador bloqueou o salvamento do progresso.</p>'}
    <div class="hero-links">${button('Jogar novamente', 'restart', 'primary')}${button('Voltar ao início', 'home')}</div>
    </div></section>`);
}

function updateSound() {
  const enabled = soundEnabled();
  sound.setAttribute('aria-pressed', String(enabled));
  sound.querySelector('#sound-label').textContent = enabled ? 'Som ligado' : 'Som desligado';
  sound.querySelector('#sound-icon').textContent = enabled ? '♫' : '♩';
}

document.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target === sound) {
    toggleSound();
    updateSound();
    return;
  }
  const [action, value, source] = (target.dataset.action || (target.id === 'home' ? 'home' : '')).split(':');
  if (!action) return;
  if (action !== 'answer' && !(action === 'next' && game.index + 1 === game.questions.length)) playSound('click');
  switch (action) {
    case 'home': home(); break;
    case 'modes': chooseMode(); break;
    case 'team': showTeam(); break;
    case 'select': showTeam(true); break;
    case 'book': showBook(); break;
    case 'mode':
      if (value === 'comic') start({ mode: 'comic' });
      else if (value === 'character') showTeam(true);
      else {
        pending = { mode: 'adventure', source: 'modes', backLabel: 'Voltar aos modos' };
        chooseLevel();
      }
      break;
    case 'host':
      pending = { mode: 'character', character: value, source,
        backLabel: source === 'book' ? 'Voltar às conquistas' : 'Voltar à turma' };
      chooseLevel();
      break;
    case 'level': start({ mode: pending.mode, character: pending.character, level: value }); break;
    case 'answer': answer(Number(value)); break;
    case 'next':
      if (!game.answered) break;
      if (game.index + 1 === game.questions.length) result();
      else {
        game.index++;
        game.answered = false;
        showQuestion();
      }
      break;
    case 'restart': start(game.config); break;
  }
});

updateSound();
home(false);

const brand = document.querySelector('#brand-art');
brand.dataset.art = './assets/logo/oishi-logo.png';
brand.dataset.alt = 'Logomarca oficial OiSH!';
loadArtwork(document.querySelector('.top'));

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // O jogo continua acessível quando o navegador não permite cache offline.
  });
}
