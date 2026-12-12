import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import test from 'node:test';
import { main } from '../../src/index.ts';
import { join } from '../../src/util/path.ts';
import { copyFixture } from '../helpers/copy-fixture.ts';
import { createOptions } from '../helpers/create-options.ts';

test('Cached files revalidate module resolution when a new file shadows an import', async () => {
  const cwd = await copyFixture('fixtures/infra/cache-module-resolution');
  const cacheLocation = mkdtempSync(join(tmpdir(), 'knip-cache-'));

  const run = async () => main(await createOptions({ cwd, args: { cache: true, 'cache-location': cacheLocation } }));

  try {
    assert.deepEqual(Object.keys((await run()).issues.files), []);

    writeFileSync(join(cwd, 'src/util.js'), 'export const v = 99999;\n');

    assert.deepEqual(Object.keys((await run()).issues.files), ['src/util/index.js']);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
    rmSync(cacheLocation, { recursive: true, force: true });
  }
});
