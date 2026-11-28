const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');

(async () => {
  const engine = process.env.OISHI_ENGINE === 'webkit' ? webkit : chromium;
  const browser = await engine.launch({
    executablePath: process.env.OISHI_BROWSER || undefined,
    args: engine === chromium ? ['--no-sandbox'] : [],
  });
  try {
    const context = await browser.newContext({ viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
    await page.goto(process.env.OISHI_URL || 'http://localhost:8000/oishi-desafio-dos-sabores/');
    await page.getByRole('heading', { name: /Desafio dos Sabores/ }).waitFor();
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => new Promise(resolve => {
      if (navigator.serviceWorker.controller) resolve();
      else navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
    })));
    const manifest = await page.evaluate(() => fetch('./manifest.webmanifest').then(response => response.json()));
    assert.equal(manifest.start_url, './');
    assert.equal(manifest.icons.length, 2);
    const logo = page.locator('#brand-art img[alt="Logomarca oficial OiSH!"]');
    await logo.waitFor();
    await page.locator('.team-gallery img').last().waitFor();
    assert.equal(await page.locator('.team-gallery img').count(), 5);
    const noOverflow = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    await noOverflow();
    const click = name => page.getByRole('button', { name, exact: true }).click();
    await click('Som desligado');
    assert.equal(await page.getByRole('button', { name: 'Som ligado' }).getAttribute('aria-pressed'), 'true');
    await page.reload();
    await click('Som ligado');
    await page.getByRole('button', { name: 'Som desligado' }).waitFor();

    const answers = await page.evaluate(async () => {
      const { questions, comicQuestions } = await import('./js/questions.js');
      return Object.fromEntries([...questions, ...comicQuestions].map(question => [question.prompt, question.correct]));
    });
    const play = async (length, misses = []) => {
      const prompts = new Set();
      for (let index = 0; index < length; index++) {
        const prompt = await page.locator('h1').textContent();
        assert.ok(!prompts.has(prompt));
        prompts.add(prompt);
        assert.equal(await page.locator('progress').getAttribute('value'), String(index + 1));
        const choices = page.locator('.answer');
        const texts = await choices.locator('span:nth-child(2)').allTextContents();
        const right = texts.indexOf(answers[prompt]);
        assert.ok(right >= 0);
        await choices.nth(misses.includes(index) ? (right + 1) % 3 : right).click();
        assert.equal(await page.locator('.answer.correct').count(), 1);
        if (misses.includes(index)) await page.getByRole('status').getByText(/Boa tentativa/).waitFor();
        await noOverflow();
        await click(index === length - 1 ? 'Ver resultado' : 'Próxima pergunta');
      }
      assert.equal(await page.locator('.result-points').textContent(), (length - misses.length) * 100 + ' pontos');
    };
    await page.keyboard.press('Tab');
    assert.ok(await page.evaluate(() => document.activeElement.matches('button:focus-visible')));
    await click('JOGAR');
    await page.locator('[data-action="mode:adventure"]').click();
    assert.equal(await page.locator('[data-action^="level:"]').count(), 3);
    await page.locator('[data-action="level:mirim"]').click();
    await play(10);
    await click('Jogar novamente');
    await page.getByText('Pergunta 1 de 10').waitFor();
    assert.equal(await page.locator('#points').textContent(), '0 pontos');

    await click('Turma do Oishi-kun, início');
    await click('JOGAR');
    await page.locator('[data-action="mode:character"]').click();
    await page.locator('.character-card').first().getByRole('button').click();
    await page.locator('[data-action="level:aventureiro"]').click();
    await play(5, [0]);
    await page.getByText('✦ Medalha do Sushi desbloqueada!').waitFor();
    await page.reload();
    await click('Minhas Conquistas');
    await page.getByText('1 de 5 medalhas').waitFor();
    await page.getByText('Recorde neste dispositivo: 1000 pontos').waitFor();

    await context.setOffline(true);
    await page.reload();
    await logo.waitFor();
    await click('JOGAR');
    await page.locator('[data-action="mode:comic"]').click();
    await play(10, [0, 1]);
    await page.getByRole('heading', { name: 'Guardião dos Sabores' }).waitFor();
    await page.locator('.result .team-gallery img').last().waitFor();
    assert.equal(await page.locator('.result .team-gallery img').count(), 5);
    await click('Voltar ao início');
    await page.setViewportSize({ width: 768, height: 1024 });
    await noOverflow();
    await click('Conheça a Turma');
    await page.locator('.character-card').last().getByRole('button').click();
    await page.locator('[data-action="level:mestre"]').click();
    await page.getByRole('img', { name: 'Ilustração de Manga-chan' }).waitFor();
    await play(5);
    assert.deepEqual(errors, []);
    console.log('Passou: três modos, três níveis, teclado, som, pontuação, medalha, persistência, reinício, subpasta, offline e telas de 320/768 px sem erros no console.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
