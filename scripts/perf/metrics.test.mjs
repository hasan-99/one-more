import assert from 'node:assert/strict';
import test from 'node:test';

import { aggregateDuplicateApiRoutes } from './metrics.mjs';

test('duplicate API routes include duplicates observed in any run', () => {
  const result = aggregateDuplicateApiRoutes([
    { duplicateApiRoutes: [] },
    { duplicateApiRoutes: [{ route: '/rpc/challenges', count: 2 }] },
    { duplicateApiRoutes: [{ route: '/rpc/challenges', count: 3 }] },
  ]);
  assert.deepEqual(result, [{ route: '/rpc/challenges', runs: 2, extraCalls: 3 }]);
});

test('duplicate API aggregation returns an empty list when all runs are clean', () => {
  assert.deepEqual(aggregateDuplicateApiRoutes([{ duplicateApiRoutes: [] }]), []);
});
