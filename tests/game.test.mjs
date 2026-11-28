import assert from 'node:assert/strict';
import { test } from 'node:test';
import { characters, levels, questions, comicQuestions, drawQuestions } from '../js/questions.js';
import { finishGame, rank, readProgress, hasAllMedals } from '../js/achievements.js';

test('valida IDs, texto, alternativas, gabarito e estoque por nível', () => {
  const ids = new Set();
  const prompts = new Set();
  for (const question of [...questions, ...comicQuestions]) {
    assert.match(question.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(question.id), question.id);
    assert.ok(!prompts.has(question.prompt), question.prompt);
    ids.add(question.id);
    prompts.add(question.prompt);
    for (const text of [question.prompt, question.explanation, ...question.options]) {
      assert.ok(typeof text === 'string' && text.trim(), question.id);
    }
    assert.equal(question.options.length, 3, question.id);
    assert.equal(new Set(question.options.map(option => option.trim().toLowerCase())).size, 3, question.id);
    assert.ok(question.options.includes(question.correct), question.id);
    assert.ok(characters.some(host => host.id === question.character &&
      (host.category === question.category || question.category === 'gibi')), question.id);
  }
  assert.ok(comicQuestions.length >= 10);
  assert.ok(comicQuestions.every(question => question.category === 'gibi' && question.difficulty === 'gibi'));
  assert.ok(questions.every(question => levels.some(level => level.id === question.difficulty)));
  const counts = characters.map(host => questions.filter(question => question.character === host.id).length);
  assert.equal(new Set(counts).size, 1);
  assert.ok(questions.length >= 50);
  for (const { id: level } of levels) {
    assert.ok(questions.filter(question => question.difficulty === level).length >= 10);
    for (const { id: host } of characters) {
      assert.ok(questions.filter(question => question.difficulty === level && question.character === host).length >= 5);
    }
  }
});

test('sorteia os três modos, sem repetição e com alternativas embaralhadas', () => {
  const configs = [{ mode: 'comic' }];
  for (const { id: level } of levels) {
    configs.push({ mode: 'adventure', level });
    for (const { id: character } of characters) configs.push({ mode: 'character', level, character });
  }
  for (const config of configs) {
    const orders = new Set();
    const slots = new Set();
    for (let iteration = 0; iteration < 20; iteration++) {
      const hand = drawQuestions(config);
      assert.equal(hand.length, config.character ? 5 : 10);
      assert.equal(new Set(hand.map(question => question.id)).size, hand.length);
      orders.add(hand.map(question => question.id).join());
      for (const question of hand) {
        const original = [...questions, ...comicQuestions].find(item => item.id === question.id);
        assert.deepEqual([...original.options].sort(), [...question.options].sort());
        slots.add(question.options.indexOf(question.correct));
        assert.equal(question.difficulty, config.level ?? 'gibi');
        if (config.character) assert.equal(question.character, config.character);
      }
      if (config.mode === 'adventure') {
        for (const host of characters) assert.equal(hand.filter(question => question.character === host.id).length, 2);
      }
    }
    assert.ok(orders.size > 1);
    assert.equal(slots.size, 3);
  }
});

test('classifica as partidas de cinco e dez perguntas', () => {
  assert.deepEqual(Array.from({ length: 11 }, (_, hits) => rank(hits, 10).stars), [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]);
  assert.deepEqual(Array.from({ length: 6 }, (_, hits) => rank(hits, 5).stars), [1, 1, 1, 2, 3, 3]);
  assert.equal(rank(5, 5).trophy, true);
  assert.equal(rank(9, 10).trophy, undefined);
});

test('salva recordes, libera medalhas com quatro acertos e reconhece o Livro completo', () => {
  let data;
  const storage = { getItem: () => data, setItem: (_, value) => { data = value; } };
  assert.deepEqual(readProgress(storage), { medals: [], records: {} });
  for (const { id: character } of characters) {
    const config = { mode: 'character', level: 'mirim', character };
    assert.equal(finishGame(config, 3, 5, storage).unlocked, false);
    assert.equal(finishGame(config, 4, 5, storage).unlocked, true);
    assert.equal(finishGame(config, 2, 5, storage).unlocked, false);
    assert.equal(readProgress(storage).records['character:mirim:' + character], 400);
  }
  assert.ok(hasAllMedals(readProgress(storage)));
  assert.equal(finishGame({ mode: 'adventure', level: 'mirim' }, 10, 10, storage).unlocked, false);
  assert.equal(readProgress(storage).records['adventure:mirim'], 1000);
  assert.equal(finishGame({ mode: 'comic' }, 1, 10, { setItem() { throw Error(); } }).saved, false);
});
