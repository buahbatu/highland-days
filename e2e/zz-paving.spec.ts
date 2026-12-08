import { test } from './fixtures';

const shots: [string, string, number, number, number][] = [
  ['bata', 'sandbox', 16.8, 15.2, 0.45],
  ['topi-uskup', 'sandbox', 22.8, 15.2, 0.45],
  ['dua-dua', 'sandbox', 19.8, 16.6, 0.9],
  ['sekarang-trotoar', 'buahbatu', 20, 17, 0.45],
];
for (const [name, area, x, y, zoom] of shots) {
  test('zz ' + name, async ({ game: { page } }) => {
    test.setTimeout(120_000);
    await page.evaluate(async (a) => { await window.__BB__?.enterArea(a, 'start'); await window.__BB__?.setHour(10); }, area);
    await page.evaluate(([px, py, cz]) => { window.__BB__?.placePlayer(px, py, 's'); window.__BB__?.setCamera({ zoom: cz }); }, [x, y, zoom] as const);
    await page.evaluate(() => window.__BB__?.setFx(true));
    await page.waitForFunction(() => (window.__BB__?.lighting()?.passes.length ?? 0) > 0, undefined, { timeout: 20000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'C:/Users/User/AppData/Local/Temp/claude/071b634620dcc7ce/51ac0a11-9ce2-4944-a0e9-99f23c6ad3c7/scratchpad/shots/p-' + name + '.png' });
  });
}
