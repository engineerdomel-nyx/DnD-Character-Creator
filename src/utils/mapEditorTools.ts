export type MapEditorTool =
  | 'brush'
  | 'room'
  | 'rect'
  | 'line'
  | 'fill'
  | 'erase'
  | 'fog'
  | 'grids';

/**
 * Select/deselect toggle transition for Map Editor tools.
 * Clicking an active tool deselects it (returning null for Free-Roam mode).
 * Clicking an inactive tool selects it for editing.
 */
export function toggleMapEditorTool(
  currentTool: MapEditorTool | null,
  clickedTool: MapEditorTool
): MapEditorTool | null {
  return currentTool === clickedTool ? null : clickedTool;
}

export function isFreeRoamMode(tool: MapEditorTool | null): boolean {
  return tool === null;
}

export function getMapEditorToolHint(
  tool: MapEditorTool | null,
  fogPaintMode: 'hide' | 'reveal'
): string {
  if (tool === null) {
    return 'Free-Roam Mode — Drag to explore the map or pinch to zoom without placing tiles. Tap any edit tool to activate it.';
  }
  switch (tool) {
    case 'grids':
      return 'Drag any custom grid to move it across areas, or drag its bottom-right handle to resize. Tap Grids again to free-roam.';
    case 'fog':
      return fogPaintMode === 'hide'
        ? 'Tap or drag across grid squares to conceal them under Fog of War, or tap Fog again to free-roam.'
        : 'Tap or drag across fogged squares to reveal them, or tap Fog again to free-roam.';
    case 'room':
      return 'Drag a rectangle to build room walls automatically. Tap Room Box again to free-roam.';
    case 'rect':
      return 'Drag a rectangle to fill an area with the active brush. Tap Fill Box again to free-roam.';
    case 'line':
      return 'Drag from start to end to draw straight walls, rivers, or paths. Tap Line again to free-roam.';
    case 'fill':
      return 'Tap any region to flood-fill with the active terrain. Tap Bucket Fill again to free-roam.';
    case 'erase':
      return 'Tap or drag across grid squares to erase terrain. Tap Eraser again to free-roam.';
    case 'brush':
    default:
      return 'Tap or drag across grid squares to paint. Tap Brush again to deselect and free-roam.';
  }
}
