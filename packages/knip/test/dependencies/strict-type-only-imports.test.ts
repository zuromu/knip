import assert from 'node:assert/strict';
import test from 'node:test';
import { main } from '../../src/index.ts';
import baseCounters from '../helpers/baseCounters.ts';
import { createOptions } from '../helpers/create-options.ts';
import { resolve } from '../helpers/resolve.ts';

const cwd = resolve('fixtures/dependencies/strict-type-only-imports');

test('Report type-only imports of unlisted dependencies and unresolved files (strict)', async () => {
  const { issues, counters } = await main(await createOptions({ cwd, isStrict: true }));

  assert(issues.unlisted['index.ts']['unlisted-type-only']);
  assert(issues.unresolved['index.ts']['./missing.js']);
  assert(issues.dependencies['package.json']['listed-type-only']);
  assert(!issues.devDependencies['package.json']?.['dev-type-only']);
  assert(!issues.unlisted['index.ts']?.['listed-type-only']);

  assert.deepEqual(counters, {
    ...baseCounters,
    dependencies: 1,
    unresolved: 1,
    unlisted: 1,
    processed: 1,
    total: 1,
  });
});
