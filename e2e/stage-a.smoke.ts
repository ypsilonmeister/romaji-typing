import { expect, test } from '@playwright/test';

test('初回案内から Stage A を練習し、再読み込み後に記録を確認できる', async ({ page }) => {
  await page.goto('/romaji-typing/');
  const intro = page.getByRole('heading', { name: /IME をオフ/ });
  await expect(intro).toBeVisible();
  await page.getByRole('button', { name: 'はじめる', exact: true }).click();

  const stageA = page.getByRole('button', { name: /^Stage A:/ });
  await stageA.click();

  const prompt = page.getByRole('region', { name: 'おだい', exact: true });
  await expect(prompt).toHaveText('あ');
  await page.keyboard.press('a');
  await expect(prompt).toHaveText('か');

  await page.getByRole('button', { name: 'おわる', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'またね' })).toBeVisible();

  const parentGate = page.getByRole('button', { name: 'おうちのひと' });
  const records = page.getByRole('table').getByRole('cell', { name: '1', exact: true });
  await page.getByRole('button', { name: 'はじめに もどる' }).click();
  await parentGate.click();
  await expect(records).toBeVisible();

  await page.reload();
  await expect(stageA).toBeVisible();
  await parentGate.click();
  await expect(records).toBeVisible();
});
