import { test, expect, Locator } from '@playwright/test';

async function wrapperOpacity(heading: Locator): Promise<string> {
  return heading.evaluate((element) => {
    const fadeWrapper = element.closest('section')?.parentElement;
    return fadeWrapper ? getComputedStyle(fadeWrapper).opacity : 'missing';
  });
}

const sectionHeadings = [
  'Gaze Mouse Grid',
  'Results from my work',
  'Tools I work with',
  'About me',
  'Open to new roles'
];

test.describe('Home page', () => {
  test('should show each section after the visitor scrolls to the section', async ({ page }) => {
    await page.goto('/');
    const lastHeading = page.getByRole('heading', { name: 'Open to new roles' });
    await expect.poll(() => wrapperOpacity(lastHeading)).toBe('0');

    for (const name of sectionHeadings) {
      const heading = page.getByRole('heading', { name, exact: true });
      await heading.scrollIntoViewIfNeeded();
      await expect.poll(() => wrapperOpacity(heading)).toBe('1');
    }
  });

  test('should stop the greeting bounce within five seconds', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.bouncing-letter').first()).toBeVisible();

    const endTimes = await page
      .locator('.bouncing-letter')
      .evaluateAll((letters) =>
        letters.flatMap((letter) =>
          letter.getAnimations().map((animation) => animation.effect?.getComputedTiming().endTime)
        )
      );
    const lastEndTime = Math.max(...endTimes.map(Number));
    expect(lastEndTime).toBeGreaterThan(0);
    expect(lastEndTime).toBeLessThan(5_000);
  });

  test('should show the page without motion when the visitor turns off motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    await expect(page.locator('.bouncing-letter').first()).toHaveCSS('animation-name', 'none');
    expect(await wrapperOpacity(page.getByRole('heading', { name: 'Open to new roles' }))).toBe('1');
  });

  test('should fit the page on a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(pageWidth).toBe(375);
  });
});
