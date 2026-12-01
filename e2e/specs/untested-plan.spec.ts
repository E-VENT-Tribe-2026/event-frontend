import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from '../fixtures';
import { runUntestedCase, type PlanCase } from '../runners';

const rows = JSON.parse(
  readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'untested-frontend.json'), 'utf8'),
) as PlanCase[];

test.describe('Untested frontend rows from E-VENT Test Plan', () => {
  for (const row of rows) {
    test(`${row.id} — ${(row.ac || '').slice(0, 90)}`, async ({ page }) => {
      test.info().annotations.push({ type: 'screen', description: row.screen });
      test.info().annotations.push({ type: 'source', description: row.src || '' });
      await runUntestedCase(page, row);
    });
  }
});
