import { test, expect } from '@playwright/test';

const servicePath = '/services/fix-vibe-coded-apps/';

test.describe('Fix vibe-coded apps page', () => {
  test('should fit the page on a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(servicePath);

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(pageWidth).toBe(375);
  });

  test('should run the scene animations for a visitor without a motion preference', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(servicePath);

    const animationCount = await page.evaluate(() => document.getAnimations().length);
    expect(animationCount).toBeGreaterThan(0);
  });

  test('should show still scenes for a visitor who prefers reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(servicePath);

    const animationCount = await page.evaluate(() => document.getAnimations().length);
    expect(animationCount).toBe(0);
  });

  test('should open the service page from the footer of the home page', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('navigation', { name: 'Services' }).getByRole('link', { name: 'Fix vibe-coded apps' }).click();

    await expect(page).toHaveURL(servicePath);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fix your vibe-coded app');
  });
});
