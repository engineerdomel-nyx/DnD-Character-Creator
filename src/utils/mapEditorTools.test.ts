import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMapEditorToolHint,
  isFreeRoamMode,
  toggleMapEditorTool,
} from './mapEditorTools';

test('toggleMapEditorTool selects an inactive tool and deselects an active tool back to Free-Roam', () => {
  assert.equal(isFreeRoamMode(null), true);
  const selected = toggleMapEditorTool(null, 'brush');
  assert.equal(selected, 'brush');
  assert.equal(isFreeRoamMode(selected), false);

  // Switching directly to another tool selects the new tool
  const switched = toggleMapEditorTool(selected, 'room');
  assert.equal(switched, 'room');

  // Clicking the currently active tool deselects it into Free-Roam mode
  const deselected = toggleMapEditorTool(switched, 'room');
  assert.equal(deselected, null);
  assert.equal(isFreeRoamMode(deselected), true);
});

test('getMapEditorToolHint describes Free-Roam mode when no tool is selected', () => {
  const hint = getMapEditorToolHint(null, 'hide');
  assert.match(hint, /Free-Roam/i);
});
