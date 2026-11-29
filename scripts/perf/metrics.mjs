export function aggregateDuplicateApiRoutes(runs) {
  const totals = new Map();
  for (const run of runs) {
    for (const duplicate of run.duplicateApiRoutes) {
      const total = totals.get(duplicate.route) ?? { route: duplicate.route, runs: 0, extraCalls: 0 };
      total.runs += 1;
      total.extraCalls += duplicate.count - 1;
      totals.set(duplicate.route, total);
    }
  }
  return [...totals.values()].sort((a, b) => a.route.localeCompare(b.route));
}
