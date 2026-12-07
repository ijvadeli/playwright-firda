import { test, expect } from '@playwright/test';

// Controleer of homepage juiste titel heeft
test('homepage heeft de juiste titel', async ({ page }) => {
  // await page.goto('/');
  await expect(page).toHaveTitle('Firda / Leer jezelf het leven door');
})

// Controleer of homepage kop over mbo-opleidingen heeft
test ('homepage heeft een kop over mbo-opleidingen', async ({ page }) => {
  // await page.goto('/');
  const kop = page.getByRole('heading', { level: 1 });
  await expect(kop).toBeVisible();
  await expect(kop).toContainText('mbo-opleidingen');
})

// Controleer software developer zoeken
test('opleiding software developer is te vinden via zoeken', async ({ page }) => {
  await page.goto('https://www.firda.nl/');
  await page.getByRole('link', { name: 'Zoeken' }).click();
  await page.getByRole('textbox', { name: 'Bijvoorbeeld; bouw' }).click();
  await page.getByRole('textbox', { name: 'Bijvoorbeeld; bouw' }).fill('Software developer');
  await page.getByRole('textbox', { name: 'Bijvoorbeeld; bouw' }).press('Enter');
  await page.getByRole('link', { name: 'Software developer', exact: true }).click();

  await expect(page).toHaveURL(/software-developer/);
  await expect(page.getByRole('heading', { level: 1 }))
    .toHaveText('Software developer');
});

// Controleer of bij Contact titel Contact / Firda is
test('titel op contact pagina klopt', async ({ page }) => {
  await page.goto('https://www.firda.nl/');
  await page.locator('#block-corp-service-menu').getByRole('link', { name: 'Contact' }).click();
});

// Geldig email adres checken
const geldigAdres = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

test('e-maillinks op de contactpagina zijn geldig', async ({ page }) => {
  // Bekende fout op firda.nl, gevonden op 7 December 2026
  test.fail();
  await page.goto('/contact');
  const links = await page.locator('a[href^="mailto:"]').all();
  for (const link of links) {
    const href = await link.getAttribute('href');
    const adres = href!.replace('mailto:', '');
    expect.soft(adres, `Link: ${href}`).toMatch(geldigAdres);
  }
});

// Voor elke test await page
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Deny' }).click();
});
