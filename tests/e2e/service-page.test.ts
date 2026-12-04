import { test, expect } from '@playwright/test';

const servicePath = '/services/fix-vibe-coded-apps/';

test.describe('Fix vibe-coded apps page', () => {
  test('should fit the page on a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(servicePath);

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(pageWidth).toBe(375);
  });

  test('should show each code sample with highlighted code', async ({ page }) => {
    await page.goto(servicePath);

    const codeSamples = page.locator('figure pre.shiki');
    await expect(codeSamples).toHaveCount(8);
  });

  test('should open the service page from the footer of the home page', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('navigation', { name: 'Services' }).getByRole('link', { name: 'Fix vibe-coded apps' }).click();

    await expect(page).toHaveURL(servicePath);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fix your vibe-coded app');
  });
});
