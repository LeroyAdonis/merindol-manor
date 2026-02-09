import { test, expect } from '@playwright/test';

test.describe('Merindol Manor Landing Page - Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
  });

  test('should load the homepage successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Merindol Manor/);
    await expect(page.locator('main')).toBeVisible();
  });

  test('should capture hero section screenshot', async ({ page }) => {
    const hero = page.locator('section').first();
    await expect(hero).toBeVisible();
    await hero.screenshot({ path: 'test-results/hero-section.png' });
  });

  test('should capture full page screenshot - desktop', async ({ page }) => {
    await page.screenshot({
      path: 'test-results/landing-desktop.png',
      fullPage: true
    });
  });

  test('should capture mobile view screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/landing-mobile.png',
      fullPage: true
    });
  });

  test('should capture tablet view screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/landing-tablet.png',
      fullPage: true
    });
  });

  test('should verify hero section content', async ({ page }) => {
    const hero = page.locator('section').first();

    // Check for hero content
    await expect(hero.locator('h1')).toContainText(/luxury|elegance|timeless/i);

    // Check for CTA buttons
    const ctas = hero.locator('a').filter({ hasText: /(explore|discover|rooms|activities)/i });
    await expect(cts.first()).toBeVisible();
  });

  test('should verify rooms section displays', async ({ page }) => {
    // Scroll to rooms section
    await page.locator('section').filter({ hasText: /accommodation|rooms/i }).scrollIntoViewIfNeeded();

    // Check for room cards
    const roomCards = page.locator('[class*="room"]').or(page.locator('a').filter({ hasText: /suite|room/i }));
    await expect(roomCards.first()).toBeVisible({ timeout: 5000 });
  });

  test('should verify activities section displays', async ({ page }) => {
    // Scroll to activities section
    await page.locator('section').filter({ hasText: /activity|experience|discover/i }).nth(1).scrollIntoViewIfNeeded();

    // Check for activity cards
    const activities = page.locator('[class*="activity"]');
    const count = await activities.count();
    console.log(`Found ${count} activity cards`);
  });

  test('should verify testimonials section', async ({ page }) => {
    // Scroll to testimonials
    await page.locator('section').filter({ hasText: /testimonial|guest/i }).scrollIntoViewIfNeeded();

    // Check for testimonials
    const testimonials = page.locator('[class*="testimonial"]').or(page.locator('blockquote'));
    await expect(testimonials.first()).toBeVisible({ timeout: 5000 });
  });

  test('should verify CTA section', async ({ page }) => {
    // Scroll to CTA
    await page.locator('section').last().scrollIntoViewIfNeeded();

    // Check for booking CTA
    const cta = page.locator('a').filter({ hasText: /book|reserve|stay/i });
    await expect(cta.first()).toBeVisible();
  });

  test('should verify responsive navigation', async ({ page }) => {
    // Test mobile view
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:3000');

    // Check for mobile menu button
    const menuBtn = page.locator('button[aria-label*="menu" i], button:has-text("menu" i)').or(
      page.locator('svg').filter({ hasText: /menu/i })
    );
    const count = await menuBtn.count();
    console.log(`Found ${count} potential menu buttons`);
  });

  test('should capture dark mode activities section screenshot', async ({ page }) => {
    const activitiesSection = page.locator('section').filter({ hasText: /activity|experience/i }).nth(1);
    await activitiesSection.scrollIntoViewIfNeeded();
    await activitiesSection.screenshot({ path: 'test-results/activities-section.png' });
  });
});
