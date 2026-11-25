import test from 'node:test';
import assert from 'node:assert/strict';
import { parseShareLinkParams } from './shareLinkParams';

test('parseShareLinkParams resolves default state when no URL params exist', () => {
  const parsed = parseShareLinkParams('', '');
  assert.equal(parsed.source, 'none');
  assert.equal(parsed.params.join, null);
  assert.equal(parsed.params.room, null);
  assert.equal(parsed.params.tab, null);
  assert.equal(parsed.resolved.tab, 'sheet');
  assert.equal(parsed.resolved.dmSection, 'combat');
  assert.equal(parsed.resolved.roomId, 'table-alpha');
  assert.equal(parsed.resolved.role, 'GM');
});

test('parseShareLinkParams routes ?join= links to Options as Player and preserves room', () => {
  const parsed = parseShareLinkParams('?join=VAELOR-5524&room=table-vaelor&tab=combat', '');
  assert.equal(parsed.source, 'search');
  assert.equal(parsed.params.join, 'VAELOR-5524');
  assert.equal(parsed.params.room, 'table-vaelor');
  assert.equal(parsed.params.tab, 'combat');
  assert.equal(parsed.resolved.tab, 'options');
  assert.equal(parsed.resolved.roomId, 'table-vaelor');
  assert.equal(parsed.resolved.role, 'Player');
});

test('parseShareLinkParams handles DM sub-tabs and case-insensitive keys', () => {
  const parsed = parseShareLinkParams('?Tab=Map-Editor&Room=table-shattered&Role=player', '');
  assert.equal(parsed.params.tab, 'Map-Editor');
  assert.equal(parsed.params.room, 'table-shattered');
  assert.equal(parsed.resolved.tab, 'dm');
  assert.equal(parsed.resolved.dmSection, 'map-editor');
  assert.equal(parsed.resolved.roomId, 'table-shattered');
  assert.equal(parsed.resolved.role, 'Player');
});

test('parseShareLinkParams falls back cleanly to hash parameters when search is empty', () => {
  const parsed = parseShareLinkParams('', '#?join=SHATTE-2443&room=table-pf1e');
  assert.equal(parsed.source, 'hash');
  assert.equal(parsed.params.join, 'SHATTE-2443');
  assert.equal(parsed.params.room, 'table-pf1e');
  assert.equal(parsed.resolved.tab, 'options');
  assert.equal(parsed.resolved.role, 'Player');
});

test('parseShareLinkParams safely falls back to sheet on unrecognized tab value', () => {
  const parsed = parseShareLinkParams('?tab=unknown-view', '');
  assert.equal(parsed.params.tab, 'unknown-view');
  assert.equal(parsed.resolved.tab, 'sheet');
  assert.match(parsed.resolved.reason, /Unrecognized/);
});
