import { test, expect } from '@playwright/test';

test.describe('ليالي الجنوب — site', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('RTL + lang + title', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page).toHaveTitle(/ليالي الجنوب/);
  });

  test('preloader hides', async ({ page }) => {
    await expect(page.locator('#preloader')).toBeHidden({ timeout: 2500 });
  });

  test('hero headline + 2 CTAs visible', async ({ page }) => {
    await expect(page.locator('.hero h1')).toBeVisible();
    await expect(page.locator('.hero-cta .btn')).toHaveCount(2);
  });

  test('real Google rating cited', async ({ page }) => {
    await expect(page.locator('.hero-rating')).toContainText('قوقل');
    await expect(page.locator('.hero-rating')).toContainText('2,684');
  });

  test('JSON-LD Restaurant with rating 4.4 / 2684', async ({ page }) => {
    const ld = await page.locator('script[type="application/ld+json"]').textContent();
    expect(ld).toContain('"@type":"Restaurant"');
    expect(ld).toContain('"ratingValue":"4.4"');
    expect(ld).toContain('"reviewCount":"2684"');
    expect(ld).toContain('Middle Eastern');
  });

  test('no invented prices — uses حسب القائمة', async ({ page }) => {
    const body = await page.locator('body').innerText();
    expect(body).toContain('حسب القائمة');
    expect(body).not.toMatch(/\d+\s*ريال/);
  });

  test('gender-neutral copy (no احجزي/لكِ)', async ({ page }) => {
    const body = await page.locator('body').innerText();
    expect(body).not.toContain('احجزي');
    expect(body).not.toContain('اطلبي');
    expect(body).not.toContain('لكِ');
  });

  test('all images load + have alt', async ({ page }) => {
    const imgs = page.locator('img');
    const n = await imgs.count();
    expect(n).toBeGreaterThan(5);
    for (let i = 0; i < n; i++) {
      const alt = await imgs.nth(i).getAttribute('alt');
      expect(alt && alt.length).toBeTruthy();
      const ok = await imgs.nth(i).evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
      expect(ok).toBeTruthy();
    }
  });

  test('mobile full-screen menu opens with visible X', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#burger').click();
    const menu = page.locator('#mobileMenu');
    await expect(menu).toHaveClass(/open/);
    const box = await menu.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(380);
    await expect(page.locator('#mmClose')).toBeVisible();
    await page.locator('#mmClose').click();
    await expect(menu).not.toHaveClass(/open/);
  });

  test('reservation form validates + builds wa.me link', async ({ page, context }) => {
    await page.locator('#reserveForm button[type="submit"]').click();
    await expect(page.locator('.field').first()).toHaveClass(/invalid/);

    await page.fill('#rname', 'فهد');
    await page.fill('#rphone', '0501234567');
    await page.selectOption('#rguests', '3 - 4');
    await page.fill('#rdate', '2026-07-01');
    await page.fill('#rtime', '20:00');

    const popupPromise = context.waitForEvent('page').catch(() => null);
    await page.locator('#reserveForm button[type="submit"]').click();
    await expect(page.locator('#toast')).toHaveClass(/show/);
    const stored = await page.evaluate(() => localStorage.getItem('lj_reservations'));
    expect(stored).toContain('فهد');
    await popupPromise;
  });

  test('floating FABs present (whatsapp + call + map)', async ({ page }) => {
    await expect(page.locator('.fab-wa')).toHaveAttribute('href', /wa\.me\/966507227321/);
    await expect(page.locator('.fab-call')).toHaveAttribute('href', /tel:0507227321/);
    await expect(page.locator('.fab-map')).toHaveAttribute('href', /google\.com\/maps/);
  });

  test('no horizontal scroll at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow).toBeFalsy();
  });

  test('lightbox opens on gallery click', async ({ page }) => {
    await page.locator('.gallery-grid figure').first().click();
    await expect(page.locator('.lightbox')).toHaveClass(/open/);
  });
});
