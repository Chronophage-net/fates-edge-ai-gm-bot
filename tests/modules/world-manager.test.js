const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
// The public bot ships SRD content only, with no region files; tests read
// invented regions from tests/fixtures/data instead. The modules resolve
// data/ against the working directory, so switch to the fixture root first.
process.chdir(path.join(__dirname, '..', 'fixtures'));
const { WorldManager } = require('../../modules/world-manager.js');

// ============================================================
// getRegion() -- id normalization against a small fixture map
// ============================================================

test('getRegion() normalizes spaces to underscores and lowercases before lookup', () => {
  const world = new WorldManager();
  world.regions = {
    twin_hills: { title: 'Twin Hills — Border Country' },
    the_wilds: { title: 'The Wilds' },
  };
  assert.strictEqual(world.getRegion('Twin Hills'), world.regions.twin_hills);
  assert.strictEqual(world.getRegion('twin hills'), world.regions.twin_hills);
  assert.strictEqual(world.getRegion('TWIN_HILLS'), world.regions.twin_hills);
  assert.strictEqual(world.getRegion('  the wilds  '), world.regions.the_wilds);
});

test('getRegion() returns null for an id that is not loaded', () => {
  const world = new WorldManager();
  world.regions = { example_vale: { title: 'Example Vale' } };
  assert.strictEqual(world.getRegion('example_coast'), null);
});

// Regression case from this codebase's cross-cutting bug pattern: a
// display name converted to a lookup key with HYPHENS instead of the
// underscores data/regions/*.json filenames use.
test('getRegion() resolves multi-word region names against data/regions/*.json filename stems', async () => {
  const world = new WorldManager();
  await world.loadAll();
  const cases = ['Twin Hills', 'The Wilds', 'Example Vale'];
  for (const name of cases) {
    const region = world.getRegion(name);
    assert.ok(region, `getRegion("${name}") should resolve to a loaded region`);
  }
});

// ============================================================
// listRegions() -- sort order
// ============================================================

test('listRegions() returns {id, title} pairs sorted by title', () => {
  const world = new WorldManager();
  world.regions = {
    zenith: { title: 'Zenith' },
    alder: { title: 'Alder' },
    marsh: { title: 'Marsh' },
  };
  const list = world.listRegions();
  assert.deepStrictEqual(list.map(r => r.id), ['alder', 'marsh', 'zenith']);
});

test('listRegions() falls back to label then id when title is missing', () => {
  const world = new WorldManager();
  world.regions = {
    foo: { label: 'Foo Label' },
    bar: {},
  };
  const list = world.listRegions();
  const byId = Object.fromEntries(list.map(r => [r.id, r.title]));
  assert.strictEqual(byId.foo, 'Foo Label');
  assert.strictEqual(byId.bar, 'bar');
});
