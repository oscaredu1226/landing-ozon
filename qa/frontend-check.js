async function frontendCheck(page) {
  const failures = [];
  const checks = [];
  const runtimeErrors = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const origin = 'http://localhost:4200';
  const routes = [
    '/',
    '/tratamientos',
    '/tratamientos/ozonoterapia',
    '/nosotros',
    '/especialista',
    '/preguntas-frecuentes',
    '/contacto',
    '/agendar-cita',
    '/confirmacion-cita',
    '/politica-de-privacidad',
    '/terminos-y-condiciones',
    '/tratamiento-de-datos',
    '/no-existe',
  ];
  const assert = (condition, label) => {
    checks.push({ label, passed: Boolean(condition) });
    if (!condition) failures.push(label);
  };

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(origin + route);
      await page.locator('main h1').waitFor();
      await page.evaluate(() => document.fonts.ready);
      const measurements = await page.evaluate(async () => {
        // Load below-fold images before taking full-page screenshots.
        const images = await Promise.all(
          [...document.images].map(async (img) => {
            img.loading = 'eager';
            try {
              await img.decode();
            } catch {
              /* Report the broken source below. */
            }
            return { source: img.getAttribute('src'), loaded: img.naturalWidth > 0 };
          }),
        );
        return {
          width: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
          headings: document.querySelectorAll('main h1').length,
          brokenImages: images.filter((img) => !img.loaded),
          overflowingText: [
            ...document.querySelectorAll('main h1, main h2, main h3, main p, main a.btn'),
          ]
            .filter((el) => el.scrollWidth > el.clientWidth + 2)
            .map((el) => el.textContent.trim().slice(0, 70)),
        };
      });
      const label = width + 'px ' + route;
      assert(measurements.width <= measurements.viewport + 1, label + ': no horizontal overflow');
      assert(measurements.headings === 1, label + ': one primary heading');
      assert(!measurements.brokenImages.length, label + ': images load');
      assert(!measurements.overflowingText.length, label + ': text fits');
      if (route === '/') {
        await page.screenshot({ path: '.playwright-cli/home-' + width + '.png', fullPage: true });
        await page.evaluate(() => window.scrollTo(0, 700));
        assert(
          await page
            .locator('header')
            .evaluate((el) => Math.abs(el.getBoundingClientRect().top) < 1),
          label + ': fixed header',
        );
      }
      if (
        ['/contacto', '/agendar-cita', '/tratamientos', '/preguntas-frecuentes'].includes(route) &&
        [390, 1440].includes(width)
      ) {
        await page.screenshot({
          path: '.playwright-cli/' + route.slice(1) + '-' + width + '.png',
          fullPage: true,
        });
      }
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin);
  await page.getByRole('button', { name: 'Abrir menú de navegación' }).click();
  assert(await page.getByRole('dialog').isVisible(), 'Mobile menu opens');
  await page.keyboard.press('Shift+Tab');
  assert(
    await page.locator('dialog').evaluate((el) => el.contains(document.activeElement)),
    'Menu contains keyboard focus',
  );
  await page.keyboard.press('Escape');
  assert(!(await page.locator('dialog').isVisible()), 'Escape closes menu');
  assert(
    await page
      .getByRole('button', { name: 'Abrir menú de navegación' })
      .evaluate((el) => el === document.activeElement),
    'Closing menu restores focus',
  );
  await page.getByRole('button', { name: 'Abrir menú de navegación' }).click();
  await page.mouse.click(1, 400);
  assert(!(await page.locator('dialog').isVisible()), 'Backdrop click closes menu');
  await page.getByRole('button', { name: 'Abrir menú de navegación' }).click();
  await page
    .getByRole('navigation', { name: 'Navegación móvil' })
    .getByRole('link', { name: 'Tratamientos', exact: true })
    .click();
  await page.waitForURL('**/tratamientos');
  assert(!(await page.locator('dialog').isVisible()), 'Menu navigation closes dialog');
  assert(
    await page.evaluate(() => document.body.style.overflow !== 'hidden'),
    'Menu releases page scrolling',
  );
  await page.getByRole('button', { name: 'Abrir menú de navegación' }).click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForFunction(() => !document.querySelector('dialog').open);
  assert(
    await page.evaluate(() => document.body.style.overflow !== 'hidden'),
    'Desktop resize releases page scrolling',
  );

  await page.goto(origin);
  const question = page.locator('app-faq-accordion button').first();
  await question.click();
  await page.waitForFunction(
    () =>
      document.querySelector('app-faq-accordion button').getAttribute('aria-expanded') === 'true',
  );
  assert((await question.getAttribute('aria-expanded')) === 'true', 'FAQ opens');
  assert(
    await page.locator('app-faq-accordion [role=region]').first().isVisible(),
    'FAQ answer visible',
  );
  await question.click();
  await page.waitForFunction(
    () =>
      document.querySelector('app-faq-accordion button').getAttribute('aria-expanded') === 'false',
  );
  assert((await question.getAttribute('aria-expanded')) === 'false', 'FAQ closes');
  assert(
    (await page.locator('a.map-preview').getAttribute('href')) ===
      'https://maps.app.goo.gl/NhpxiDUqXnx5EQfC7',
    'Mini-map keeps the requested Google Maps destination',
  );
  assert(
    (await page.locator('app-whatsapp-button a').first().getAttribute('href')).startsWith(
      'https://wa.me/51987468459',
    ),
    'WhatsApp destination retained',
  );
  await page.getByRole('link', { name: 'Conocer más sobre Ozonoterapia' }).click();
  await page.waitForURL('**/tratamientos/ozonoterapia');
  assert(
    (await page.locator('main h1').innerText()) === 'Ozonoterapia',
    'Treatment detail navigation',
  );

  await page.goto(origin + '/preguntas-frecuentes');
  const filters = page.locator('.filters button');
  if ((await filters.count()) > 1) {
    await filters.nth(1).click();
    await page.waitForFunction(
      () => document.querySelectorAll('.filters button')[1].getAttribute('aria-pressed') === 'true',
    );
    assert(
      (await filters.nth(1).getAttribute('aria-pressed')) === 'true',
      'FAQ category filter changes',
    );
    assert(
      (await page.locator('app-faq-accordion button').count()) > 0,
      'Filtered FAQ results visible',
    );
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + '/agendar-cita');
  await page.getByRole('button', { name: 'Solicitar cita', exact: true }).click();
  assert(
    await page.locator('#fullName').evaluate((el) => el === document.activeElement),
    'Invalid submit focuses first error',
  );
  assert(
    (await page.locator('#fullName').getAttribute('aria-describedby')) === 'fullName-error',
    'Form error associated with input',
  );
  await page.getByLabel('Nombre completo').fill('Paciente de prueba');
  await page.getByLabel('Número de teléfono').fill('987654321');
  await page.getByLabel('Correo electrónico').fill('prueba@example.com');
  await page.getByLabel('Tipo de dolor').selectOption({ label: 'Dolor de espalda' });
  await page.getByLabel('Fecha preferida').fill('2026-11-10');
  await page.getByLabel('Horario preferido').selectOption({ index: 1 });
  await page.getByLabel('Mensaje (opcional)').fill('Prueba local de presentación y navegación.');
  await page.getByLabel('Acepto el tratamiento').check();
  await page.getByRole('button', { name: 'Solicitar cita', exact: true }).click();
  await page.waitForURL('**/confirmacion-cita');
  assert(
    await page
      .locator('main')
      .innerText()
      .then((text) => text.includes('Paciente de prueba')),
    'Demo appointment confirmation retains entered data',
  );
  await page.screenshot({ path: '.playwright-cli/confirmation-mobile.png', fullPage: true });
  await page.evaluate(() => sessionStorage.removeItem('ozon-appointment-request'));
  assert(runtimeErrors.length === 0, 'No JavaScript runtime errors');
  const result = {
    total: checks.length,
    passed: checks.filter((check) => check.passed).length,
    failures,
    runtimeErrors,
  };
  console.log(JSON.stringify(result, null, 2));
  if (failures.length) throw new Error(JSON.stringify(failures));
  return result;
}
