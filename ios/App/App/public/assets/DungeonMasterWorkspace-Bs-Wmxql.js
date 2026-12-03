import { A as useAuth, I as setUserHomebrewBookmark, P as loadUserHomebrewBookmarks, at as X, b as getAbilityMod, ct as require_react, g as calculateWeaponAttack, j as require_jsx_runtime, l as calculateGridDistanceFt, m as calculateSkillBonus, n as SYSTEM_LABELS, o as calculateArmorClass, ot as Download, p as calculateSaveBonus, r as SYSTEM_SHORT_LABELS, st as createLucideIcon, ut as __toESM, v as formatSigned, x as getTokensInAoE } from "./rulesMath-BP-sNQAG.js";
import { $t as Link2, A as sanitizeFogRecord, B as isCrossEditionModule, Bt as RealmBannerBackdrop, C as loadMapBackgroundFromFile, D as getFogStatsForKeys, E as drawFogOfWarLayer, F as searchMonsterCodex, Gt as Shield, H as searchCampaignModules, Ht as Users, I as toStagedMonster, Jt as ScrollText, L as totalOnDeckCount, M as getCodexBooksForSystem, N as getCreatureTypes, O as getGridCellKeysForCustomGrid, P as removeMonsterFromOnDeck, R as updateOnDeckQuantity, Rt as GildedCorners, S as hitTestCustomMapGrid, T as applyFogToCellKeys, U as CAMPAIGN_MODULES, Ut as Swords, V as isModuleCompatibleWithSystem, Xt as Map$1, Yt as Plus, _ as computeGridBoundsForCustomGrids, a as computePinchZoomAndPan, b as drawCustomMapGrids, c as createHomebrewInFirestore, cn as BookOpen, d as toggleHomebrewUpvoteInFirestore, f as CUSTOM_GRID_COLORS, g as computeBackgroundDrawRect, h as computeAutoGridForImage, i as computePinchMetrics, j as addMonsterToOnDeck, k as getMainGridAllCellKeys, ln as ArrowRight, m as clampBackgroundScale, nn as FileText, o as getPointerHitRadius, on as ChevronRight, p as MAP_BG_MIN_SCALE, rn as Compass, sn as ChevronDown, tn as Flame, u as subscribeHomebrewInFirestore, v as computeScaleFromCornerDrag, w as sanitizeCustomMapGrids, x as expandGridToCoverAlignedImage, y as createCustomMapGrid, z as getCompatibleModuleCounts, zt as MYTHOS_REALM_ART } from "./index-C-6JmyQP.js";
import { a as Maximize2, c as Check, i as Save, n as ZoomIn, o as ChevronUp, r as Sparkles, s as ChevronLeft, t as ZoomOut } from "./zoom-out-qhy31ATh.js";
import { a as toggleMultiselectValue, c as Copy, i as summarizeItemProperties, l as ArrowUp, n as buildDefaultItemProperties, o as Grid2x2, r as getEditionCategorySchema, s as Eraser, t as HOMEBREW_EDITION_ORDER, u as ArrowDown } from "./homebrewEditionSchemas-DXnQCAfP.js";
import { t as Eye } from "./eye-C06wb8Nk.js";
import { a as Backpack, i as Heart, n as Minus, o as ArrowLeft, r as Lock, t as RotateCcw } from "./rotate-ccw-DqaAB1kZ.js";
import { n as Search, t as Trash2 } from "./trash-2-CuiQ1Vh_.js";
import { n as Upload, t as MONSTER_CODEX } from "./monsterCodexData-C0ZQguGU.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowBigUp = createLucideIcon("arrow-big-up", [["path", {
	d: "M9 13a1 1 0 0 0-1-1H5.061a1 1 0 0 1-.75-1.811l6.836-6.835a1.207 1.207 0 0 1 1.707 0l6.835 6.835a1 1 0 0 1-.75 1.811H16a1 1 0 0 0-1 1v6a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z",
	key: "lh0v7k"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bookmark = createLucideIcon("bookmark", [["path", {
	d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",
	key: "1fy3hk"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Brush = createLucideIcon("brush", [
	["path", {
		d: "m11 10 3 3",
		key: "fzmg1i"
	}],
	["path", {
		d: "M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z",
		key: "p4q2r7"
	}],
	["path", {
		d: "M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031",
		key: "wy6l02"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Crosshair = createLucideIcon("crosshair", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "22",
		x2: "18",
		y1: "12",
		y2: "12",
		key: "l9bcsi"
	}],
	["line", {
		x1: "6",
		x2: "2",
		y1: "12",
		y2: "12",
		key: "13hhkx"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "6",
		y2: "2",
		key: "10w3f3"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "22",
		y2: "18",
		key: "15g9kq"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var EyeOff = createLucideIcon("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flag = createLucideIcon("flag", [["path", {
	d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
	key: "1jaruq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FolderOpen = createLucideIcon("folder-open", [["path", {
	d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
	key: "usdka0"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Hand = createLucideIcon("hand", [
	["path", {
		d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",
		key: "1fvzgz"
	}],
	["path", {
		d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
		key: "1kc0my"
	}],
	["path", {
		d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",
		key: "10h0bg"
	}],
	["path", {
		d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
		key: "1s1gnw"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ImagePlus = createLucideIcon("image-plus", [
	["path", {
		d: "M16 5h6",
		key: "1vod17"
	}],
	["path", {
		d: "M19 2v6",
		key: "4bpg5p"
	}],
	["path", {
		d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",
		key: "1ue2ih"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Move = createLucideIcon("move", [
	["path", {
		d: "M12 2v20",
		key: "t6zp3m"
	}],
	["path", {
		d: "m15 19-3 3-3-3",
		key: "11eu04"
	}],
	["path", {
		d: "m19 9 3 3-3 3",
		key: "1mg7y2"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}],
	["path", {
		d: "m5 9-3 3 3 3",
		key: "j64kie"
	}],
	["path", {
		d: "m9 5 3-3 3 3",
		key: "l8vdw6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PackagePlus = createLucideIcon("package-plus", [
	["path", {
		d: "M16 16h6",
		key: "100bgy"
	}],
	["path", {
		d: "M19 13v6",
		key: "85cyf1"
	}],
	["path", {
		d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
		key: "e7tb2h"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "22",
		y2: "12",
		key: "a4e8g8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PaintBucket = createLucideIcon("paint-bucket", [
	["path", {
		d: "m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z",
		key: "irua1i"
	}],
	["path", {
		d: "m5 2 5 5",
		key: "1lls2c"
	}],
	["path", {
		d: "M2 13h15",
		key: "1hkzvu"
	}],
	["path", {
		d: "M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z",
		key: "xk76lq"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Radio = createLucideIcon("radio", [
	["path", {
		d: "M16.247 7.761a6 6 0 0 1 0 8.478",
		key: "1fwjs5"
	}],
	["path", {
		d: "M19.075 4.933a10 10 0 0 1 0 14.134",
		key: "ehdyv1"
	}],
	["path", {
		d: "M4.925 19.067a10 10 0 0 1 0-14.134",
		key: "1q22gi"
	}],
	["path", {
		d: "M7.753 16.239a6 6 0 0 1 0-8.478",
		key: "r2q7qm"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Redo2 = createLucideIcon("redo-2", [["path", {
	d: "m15 14 5-5-5-5",
	key: "12vg1m"
}], ["path", {
	d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",
	key: "6uklza"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Ruler = createLucideIcon("ruler", [
	["path", {
		d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
		key: "icamh8"
	}],
	["path", {
		d: "m14.5 12.5 2-2",
		key: "inckbg"
	}],
	["path", {
		d: "m11.5 9.5 2-2",
		key: "fmmyf7"
	}],
	["path", {
		d: "m8.5 6.5 2-2",
		key: "vc6u1g"
	}],
	["path", {
		d: "m17.5 15.5 2-2",
		key: "wo5hmg"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SkipForward = createLucideIcon("skip-forward", [["path", {
	d: "M21 4v16",
	key: "7j8fe9"
}], ["path", {
	d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
	key: "zs4d6"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SquareDashed = createLucideIcon("square-dashed", [
	["path", {
		d: "M5 3a2 2 0 0 0-2 2",
		key: "y57alp"
	}],
	["path", {
		d: "M19 3a2 2 0 0 1 2 2",
		key: "18rm91"
	}],
	["path", {
		d: "M21 19a2 2 0 0 1-2 2",
		key: "1j7049"
	}],
	["path", {
		d: "M5 21a2 2 0 0 1-2-2",
		key: "sbafld"
	}],
	["path", {
		d: "M9 3h1",
		key: "1yesri"
	}],
	["path", {
		d: "M9 21h1",
		key: "15o7lz"
	}],
	["path", {
		d: "M14 3h1",
		key: "1ec4yj"
	}],
	["path", {
		d: "M14 21h1",
		key: "v9vybs"
	}],
	["path", {
		d: "M3 9v1",
		key: "1r0deq"
	}],
	["path", {
		d: "M21 9v1",
		key: "mxsmne"
	}],
	["path", {
		d: "M3 14v1",
		key: "vnatye"
	}],
	["path", {
		d: "M21 14v1",
		key: "169vum"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Square = createLucideIcon("square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Undo2 = createLucideIcon("undo-2", [["path", {
	d: "M9 14 4 9l5-5",
	key: "102s5s"
}], ["path", {
	d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
	key: "f3b9sd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserPlus = createLucideIcon("user-plus", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["line", {
		x1: "19",
		x2: "19",
		y1: "8",
		y2: "14",
		key: "1bvyxn"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "11",
		y2: "11",
		key: "1shjgl"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserMinus = createLucideIcon("user-minus", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "11",
		y2: "11",
		key: "1shjgl"
	}]
]);
// src/utils/mapDrawing.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var MAP_SIZE_PRESETS = [
	{
		label: "Small (12×10)",
		cols: 12,
		rows: 10
	},
	{
		label: "Medium (16×12)",
		cols: 16,
		rows: 12
	},
	{
		label: "Large (20×16)",
		cols: 20,
		rows: 16
	},
	{
		label: "Huge (26×20)",
		cols: 26,
		rows: 20
	},
	{
		label: "Colossal (32×24)",
		cols: 32,
		rows: 24
	}
];
var TERRAIN_PALETTE = [
	{
		type: "wall",
		label: "Stone Wall",
		shortLabel: "Wall",
		group: "Structure",
		swatch: "#475569"
	},
	{
		type: "door",
		label: "Door",
		shortLabel: "Door",
		group: "Structure",
		swatch: "#92400e"
	},
	{
		type: "locked-door",
		label: "Locked Door",
		shortLabel: "Locked",
		group: "Structure",
		swatch: "#78350f"
	},
	{
		type: "pillar",
		label: "Pillar",
		shortLabel: "Pillar",
		group: "Obstacle",
		swatch: "#64748b"
	},
	{
		type: "tree",
		label: "Tree / Foliage",
		shortLabel: "Tree",
		group: "Obstacle",
		swatch: "#15803d"
	},
	{
		type: "boulder",
		label: "Boulder",
		shortLabel: "Boulder",
		group: "Obstacle",
		swatch: "#57534e"
	},
	{
		type: "pit",
		label: "Pit / Chasm",
		shortLabel: "Pit",
		group: "Obstacle",
		swatch: "#0f172a"
	},
	{
		type: "difficult",
		label: "Difficult Terrain",
		shortLabel: "Difficult",
		group: "Terrain",
		swatch: "#b45309"
	},
	{
		type: "water",
		label: "Deep Water",
		shortLabel: "Water",
		group: "Terrain",
		swatch: "#0284c7"
	},
	{
		type: "hazard",
		label: "Fire / Hazard",
		shortLabel: "Hazard",
		group: "Terrain",
		swatch: "#dc2626"
	},
	{
		type: "none",
		label: "Erase Tile",
		shortLabel: "Erase",
		group: "Terrain",
		swatch: "#e2e8f0"
	}
];
function getColumnLabel(index) {
	let n = index;
	let label = "";
	do {
		label = String.fromCharCode(65 + n % 26) + label;
		n = Math.floor(n / 26) - 1;
	} while (n >= 0);
	return label;
}
function drawTerrainTile(ctx, px, py, cellSize, terrain, isDarkMode) {
	if (terrain === "wall") {
		ctx.fillStyle = isDarkMode ? "#334155" : "#475569";
		ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);
		ctx.strokeStyle = isDarkMode ? "#1e293b" : "#334155";
		ctx.lineWidth = Math.max(1, cellSize * .034);
		ctx.strokeRect(px + 3, py + 3, cellSize - 6, cellSize - 6);
		ctx.beginPath();
		ctx.moveTo(px + 3, py + cellSize / 2);
		ctx.lineTo(px + cellSize - 3, py + cellSize / 2);
		ctx.stroke();
	} else if (terrain === "door" || terrain === "locked-door") {
		const jambW = Math.max(3, Math.round(cellSize * .16));
		const jambH = Math.max(6, Math.round(cellSize * .27));
		const leafH = Math.max(4, Math.round(cellSize * .18));
		ctx.fillStyle = isDarkMode ? "#334155" : "#475569";
		ctx.fillRect(px + 1, py + cellSize / 2 - jambH / 2, jambW, jambH);
		ctx.fillRect(px + cellSize - jambW - 1, py + cellSize / 2 - jambH / 2, jambW, jambH);
		ctx.fillStyle = terrain === "locked-door" ? "#78350f" : "#b45309";
		ctx.fillRect(px + jambW, py + cellSize / 2 - leafH / 2, cellSize - jambW * 2, leafH);
		ctx.strokeStyle = terrain === "locked-door" ? "#cbd5e1" : "#fef3c7";
		ctx.lineWidth = 1.2;
		ctx.strokeRect(px + jambW, py + cellSize / 2 - leafH / 2, cellSize - jambW * 2, leafH);
		if (terrain === "door") {
			ctx.strokeStyle = isDarkMode ? "rgba(251, 191, 36, 0.45)" : "rgba(180, 83, 9, 0.4)";
			ctx.beginPath();
			ctx.arc(px + jambW + 1, py + cellSize / 2, cellSize * .42, -Math.PI / 2, 0);
			ctx.stroke();
		} else {
			ctx.fillStyle = "#f8fafc";
			ctx.beginPath();
			ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(2, cellSize * .075), 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (terrain === "pillar") {
		ctx.fillStyle = isDarkMode ? "#475569" : "#64748b";
		ctx.beginPath();
		ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * .34, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = isDarkMode ? "#94a3b8" : "#334155";
		ctx.lineWidth = Math.max(1.2, cellSize * .045);
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * .16, 0, Math.PI * 2);
		ctx.stroke();
	} else if (terrain === "tree") {
		ctx.fillStyle = isDarkMode ? "rgba(21, 128, 61, 0.72)" : "rgba(22, 163, 74, 0.58)";
		ctx.beginPath();
		ctx.arc(px + cellSize / 2, py + cellSize / 2, cellSize * .38, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = isDarkMode ? "#4ade80" : "#166534";
		ctx.lineWidth = Math.max(1.2, cellSize * .035);
		ctx.stroke();
		ctx.fillStyle = "#78350f";
		ctx.beginPath();
		ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(2, cellSize * .09), 0, Math.PI * 2);
		ctx.fill();
	} else if (terrain === "boulder") {
		ctx.fillStyle = isDarkMode ? "#57534e" : "#78716c";
		ctx.beginPath();
		ctx.moveTo(px + cellSize * .23, py + cellSize * .27);
		ctx.lineTo(px + cellSize * .8, py + cellSize * .18);
		ctx.lineTo(px + cellSize * .86, py + cellSize * .75);
		ctx.lineTo(px + cellSize * .3, py + cellSize * .84);
		ctx.lineTo(px + cellSize * .14, py + cellSize * .61);
		ctx.closePath();
		ctx.fill();
		ctx.strokeStyle = isDarkMode ? "#a8a29e" : "#44403c";
		ctx.lineWidth = Math.max(1.2, cellSize * .034);
		ctx.stroke();
	} else if (terrain === "pit") {
		const pad = Math.max(2, cellSize * .07);
		ctx.fillStyle = isDarkMode ? "#020617" : "#0f172a";
		ctx.fillRect(px + pad, py + pad, cellSize - pad * 2, cellSize - pad * 2);
		ctx.strokeStyle = "#64748b";
		ctx.lineWidth = 1.2;
		const pad2 = cellSize * .16;
		const pad3 = cellSize * .27;
		ctx.strokeRect(px + pad2, py + pad2, cellSize - pad2 * 2, cellSize - pad2 * 2);
		ctx.strokeRect(px + pad3, py + pad3, cellSize - pad3 * 2, cellSize - pad3 * 2);
	} else if (terrain === "difficult") {
		ctx.fillStyle = isDarkMode ? "rgba(180, 83, 9, 0.38)" : "rgba(217, 119, 6, 0.22)";
		ctx.fillRect(px, py, cellSize, cellSize);
		ctx.strokeStyle = "#d97706";
		ctx.lineWidth = 1.2;
		const pad = cellSize * .18;
		ctx.beginPath();
		ctx.moveTo(px + pad, py + pad);
		ctx.lineTo(px + cellSize - pad, py + cellSize - pad);
		ctx.moveTo(px + cellSize - pad, py + pad);
		ctx.lineTo(px + pad, py + cellSize - pad);
		ctx.stroke();
	} else if (terrain === "water") {
		ctx.fillStyle = isDarkMode ? "rgba(2, 132, 199, 0.35)" : "rgba(14, 165, 233, 0.24)";
		ctx.fillRect(px, py, cellSize, cellSize);
		ctx.strokeStyle = isDarkMode ? "#38bdf8" : "#0284c7";
		ctx.lineWidth = 1.2;
		const pad = cellSize * .16;
		ctx.beginPath();
		ctx.moveTo(px + pad, py + cellSize * .4);
		ctx.quadraticCurveTo(px + cellSize * .5, py + cellSize * .28, px + cellSize - pad, py + cellSize * .4);
		ctx.moveTo(px + pad, py + cellSize * .68);
		ctx.quadraticCurveTo(px + cellSize * .5, py + cellSize * .56, px + cellSize - pad, py + cellSize * .68);
		ctx.stroke();
	} else if (terrain === "hazard") {
		ctx.fillStyle = isDarkMode ? "rgba(220, 38, 38, 0.42)" : "rgba(239, 68, 68, 0.24)";
		ctx.fillRect(px, py, cellSize, cellSize);
		ctx.strokeStyle = "#ef4444";
		ctx.lineWidth = 1.4;
		const pad = cellSize * .2;
		ctx.beginPath();
		ctx.moveTo(px + cellSize / 2, py + pad);
		ctx.lineTo(px + cellSize - pad, py + cellSize / 2);
		ctx.lineTo(px + cellSize / 2, py + cellSize - pad);
		ctx.lineTo(px + pad, py + cellSize / 2);
		ctx.closePath();
		ctx.stroke();
	}
}
/** Bresenham grid line for drawing straight walls, rivers, or roads. */
function getLineCells(start, end) {
	const cells = [];
	let x0 = start.x;
	let y0 = start.y;
	const x1 = end.x;
	const y1 = end.y;
	const dx = Math.abs(x1 - x0);
	const dy = Math.abs(y1 - y0);
	const sx = x0 < x1 ? 1 : -1;
	const sy = y0 < y1 ? 1 : -1;
	let err = dx - dy;
	while (true) {
		cells.push({
			x: x0,
			y: y0
		});
		if (x0 === x1 && y0 === y1) break;
		const e2 = 2 * err;
		if (e2 > -dy) {
			err -= dy;
			x0 += sx;
		}
		if (e2 < dx) {
			err += dx;
			y0 += sy;
		}
	}
	return cells;
}
/** Hollow rectangle perimeter for quickly sketching dungeon rooms & buildings. */
function getRectBorderCells(start, end) {
	const minX = Math.min(start.x, end.x);
	const maxX = Math.max(start.x, end.x);
	const minY = Math.min(start.y, end.y);
	const maxY = Math.max(start.y, end.y);
	const cells = [];
	for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) if (x === minX || x === maxX || y === minY || y === maxY) cells.push({
		x,
		y
	});
	return cells;
}
/** Solid filled rectangle for water pools, forest patches, or floor clearing. */
function getRectFillCells(start, end) {
	const minX = Math.min(start.x, end.x);
	const maxX = Math.max(start.x, end.x);
	const minY = Math.min(start.y, end.y);
	const maxY = Math.max(start.y, end.y);
	const cells = [];
	for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) cells.push({
		x,
		y
	});
	return cells;
}
/** Contiguous 4-directional flood fill for filling rooms, lakes, or erasing regions. */
function getFloodFillCells(start, cols, rows, terrain, replacement) {
	const targetType = terrain[`${start.x},${start.y}`] ?? "none";
	if (targetType === replacement) return [];
	const visited = /* @__PURE__ */ new Set();
	const queue = [start];
	const result = [];
	while (queue.length > 0) {
		const curr = queue.shift();
		const key = `${curr.x},${curr.y}`;
		if (visited.has(key)) continue;
		if (curr.x < 0 || curr.y < 0 || curr.x >= cols || curr.y >= rows) continue;
		if ((terrain[key] ?? "none") !== targetType) continue;
		visited.add(key);
		result.push(curr);
		queue.push({
			x: curr.x + 1,
			y: curr.y
		}, {
			x: curr.x - 1,
			y: curr.y
		}, {
			x: curr.x,
			y: curr.y + 1
		}, {
			x: curr.x,
			y: curr.y - 1
		});
	}
	return result;
}
// src/components/CombatTableView.tsx
var import_jsx_runtime = require_jsx_runtime();
var AllowedMapPreviewCanvas = ({ map, isDarkMode }) => {
	const ref = (0, import_react.useRef)(null);
	const [bgImg, setBgImg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!map.backgroundImageUrl) {
			setBgImg(null);
			return;
		}
		let cancelled = false;
		const img = new Image();
		img.onload = () => {
			if (!cancelled) setBgImg(img);
		};
		img.onerror = () => {
			if (!cancelled) setBgImg(null);
		};
		img.src = map.backgroundImageUrl;
		return () => {
			cancelled = true;
		};
	}, [map.backgroundImageUrl]);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const width = 640;
		const height = 420;
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = "100%";
		canvas.style.height = "auto";
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.save();
		ctx.scale(dpr, dpr);
		ctx.fillStyle = isDarkMode ? "#111014" : "#F1E8D8";
		ctx.fillRect(0, 0, width, height);
		const cell = Math.min(600 / Math.max(1, map.gridCols), 380 / Math.max(1, map.gridRows));
		const boardW = map.gridCols * cell;
		const boardH = map.gridRows * cell;
		const ox = (width - boardW) / 2;
		const oy = (height - boardH) / 2;
		ctx.translate(ox, oy);
		ctx.fillStyle = isDarkMode ? "#1B1921" : "#ffffff";
		ctx.fillRect(0, 0, boardW, boardH);
		if (bgImg && bgImg.naturalWidth > 0 && bgImg.naturalHeight > 0) {
			const rect = computeBackgroundDrawRect(bgImg.naturalWidth, bgImg.naturalHeight, boardW, boardH, map.backgroundFit ?? "stretch", {
				gridCols: map.gridCols,
				gridRows: map.gridRows,
				offsetX: map.backgroundOffsetX,
				offsetY: map.backgroundOffsetY,
				scale: map.backgroundScale
			});
			ctx.save();
			ctx.beginPath();
			ctx.rect(0, 0, boardW, boardH);
			ctx.clip();
			ctx.globalAlpha = map.backgroundOpacity ?? .85;
			ctx.drawImage(bgImg, rect.sx, rect.sy, rect.sw, rect.sh, rect.dx, rect.dy, rect.dw, rect.dh);
			ctx.restore();
		}
		for (const [key, terrain] of Object.entries(map.terrain)) {
			const [cx, cy] = key.split(",").map(Number);
			if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
			if (cx < 0 || cy < 0 || cx >= map.gridCols || cy >= map.gridRows) continue;
			drawTerrainTile(ctx, cx * cell, cy * cell, cell, terrain, isDarkMode);
		}
		ctx.strokeStyle = isDarkMode ? "rgba(148, 163, 184, 0.2)" : "rgba(15, 23, 42, 0.12)";
		ctx.lineWidth = .75;
		for (let x = 0; x <= map.gridCols; x++) {
			ctx.beginPath();
			ctx.moveTo(x * cell, 0);
			ctx.lineTo(x * cell, boardH);
			ctx.stroke();
		}
		for (let y = 0; y <= map.gridRows; y++) {
			ctx.beginPath();
			ctx.moveTo(0, y * cell);
			ctx.lineTo(boardW, y * cell);
			ctx.stroke();
		}
		drawCustomMapGrids(ctx, map.customGrids, cell, {
			showLabels: true,
			showHandles: false
		});
		drawFogOfWarLayer(ctx, map.fog, map.gridCols, map.gridRows, cell, {
			viewerRole: "GM",
			isDarkMode,
			compact: true
		});
		ctx.restore();
	}, [
		map,
		isDarkMode,
		bgImg
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "block w-full rounded-lg border border-slate-200 dark:border-slate-800"
	});
};
var CombatTableView = ({ room, connected, roomId, onChangeRoomId, userName, userRole, onChangeUserRole, activeCharacterId, activeCampaign, savedMaps, onSaveMap, onOpenInMapEditor, onMoveToken, onUpsertToken, onDeleteToken, onPaintTerrain, onToggleFog, onCoverAllFog, onClearFog, onSetFogRegion, onSetMapPlayerVisibility, onAddAoE, onClearAoEs, onLoadMapPreset, onUpsertOnDeckMonster, onRemoveOnDeckMonster, onPlaceOnDeckMonster, onOpenMonsterCodex, onOpenNpcCodex, onResizeMap, onClearTerrain, onChangeSystem, onNextTurn, onRollInitiative, isDarkMode }) => {
	const canvasRef = (0, import_react.useRef)(null);
	const containerRef = (0, import_react.useRef)(null);
	const isPointerDownRef = (0, import_react.useRef)(false);
	const firstFingerEditRef = (0, import_react.useRef)(null);
	const primaryPointerIdRef = (0, import_react.useRef)(null);
	const activePointersRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const pinchStartRef = (0, import_react.useRef)(null);
	const panStartRef = (0, import_react.useRef)(null);
	const hasAutoFittedRef = (0, import_react.useRef)(null);
	const [tool, setTool] = (0, import_react.useState)("select");
	const [brushTerrain, setBrushTerrain] = (0, import_react.useState)("wall");
	const [fogPaintMode, setFogPaintMode] = (0, import_react.useState)("hide");
	const [aoeShape, setAoeShape] = (0, import_react.useState)("sphere");
	const [aoeSizeFt, setAoeSizeFt] = (0, import_react.useState)(20);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [pan, setPan] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [containerWidth, setContainerWidth] = (0, import_react.useState)(0);
	const [selectedTokenId, setSelectedTokenId] = (0, import_react.useState)(null);
	const [draggingTokenId, setDraggingTokenId] = (0, import_react.useState)(null);
	const [dragHoverCell, setDragHoverCell] = (0, import_react.useState)(null);
	const [rulerStart, setRulerStart] = (0, import_react.useState)(null);
	const [rulerEnd, setRulerEnd] = (0, import_react.useState)(null);
	const [roomInput, setRoomInput] = (0, import_react.useState)(roomId);
	const [customCols, setCustomCols] = (0, import_react.useState)(16);
	const [customRows, setCustomRows] = (0, import_react.useState)(12);
	const [newMapName, setNewMapName] = (0, import_react.useState)("");
	const [showAddToken, setShowAddToken] = (0, import_react.useState)(false);
	const [newTokenName, setNewTokenName] = (0, import_react.useState)("");
	const [newTokenAc, setNewTokenAc] = (0, import_react.useState)(14);
	const [newTokenHp, setNewTokenHp] = (0, import_react.useState)(25);
	const [newTokenKind, setNewTokenKind] = (0, import_react.useState)("npc");
	const [interactionNotice, setInteractionNotice] = (0, import_react.useState)("");
	const [armedMonsterId, setArmedMonsterId] = (0, import_react.useState)(null);
	const [previewAllowedMap, setPreviewAllowedMap] = (0, import_react.useState)(null);
	const [roomBgImageEl, setRoomBgImageEl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const url = room?.backgroundImageUrl;
		if (!url) {
			setRoomBgImageEl(null);
			return;
		}
		let cancelled = false;
		const img = new Image();
		img.onload = () => {
			if (!cancelled) setRoomBgImageEl(img);
		};
		img.onerror = () => {
			if (!cancelled) setRoomBgImageEl(null);
		};
		img.src = url;
		return () => {
			cancelled = true;
		};
	}, [room?.backgroundImageUrl]);
	const cellSize = 44;
	function showNotice(msg) {
		setInteractionNotice(msg);
		window.setTimeout(() => {
			setInteractionNotice((curr) => curr === msg ? "" : curr);
		}, 3200);
	}
	function isOwnedByCurrentPlayer(tok) {
		if (userRole === "GM") return true;
		if (tok.kind !== "pc") return false;
		if (activeCharacterId && (tok.characterId === activeCharacterId || tok.id === `tok-${activeCharacterId}`)) return true;
		if (userName && tok.ownerName && tok.ownerName.toLowerCase() === userName.toLowerCase()) return true;
		return false;
	}
	(0, import_react.useEffect)(() => {
		if (userRole === "Player") {
			if (armedMonsterId) setArmedMonsterId(null);
			if (tool === "terrain" || tool === "fog" || tool === "aoe") setTool("select");
			if (selectedTokenId && room) {
				const tok = room.tokens.find((t) => t.id === selectedTokenId);
				if (tok && !isOwnedByCurrentPlayer(tok)) setSelectedTokenId(null);
			}
		}
	}, [
		userRole,
		tool,
		selectedTokenId,
		armedMonsterId,
		room,
		activeCharacterId,
		userName
	]);
	(0, import_react.useEffect)(() => {
		if (!armedMonsterId) return;
		if (!(room?.onDeckMonsters ?? []).some((m) => m.monsterId === armedMonsterId && m.quantity > 0)) setArmedMonsterId(null);
	}, [armedMonsterId, room?.onDeckMonsters]);
	(0, import_react.useEffect)(() => {
		setRoomInput(roomId);
	}, [roomId]);
	(0, import_react.useEffect)(() => {
		if (room) {
			setCustomCols(room.gridCols);
			setCustomRows(room.gridRows);
		}
	}, [room?.gridCols, room?.gridRows]);
	(0, import_react.useEffect)(() => {
		const el = containerRef.current;
		if (!el) return;
		const updateWidth = () => {
			if (el.clientWidth > 0) setContainerWidth(el.clientWidth);
		};
		updateWidth();
		const rafId = window.requestAnimationFrame(updateWidth);
		if (typeof ResizeObserver === "undefined") {
			window.addEventListener("resize", updateWidth);
			return () => {
				window.cancelAnimationFrame(rafId);
				window.removeEventListener("resize", updateWidth);
			};
		}
		const observer = new ResizeObserver(updateWidth);
		observer.observe(el);
		return () => {
			window.cancelAnimationFrame(rafId);
			observer.disconnect();
		};
	}, [room?.roomId, room?.playersCanViewMap]);
	(0, import_react.useEffect)(() => {
		if (!room || containerWidth <= 0) return;
		const mapKey = `${room.roomId}-${room.name}-${room.gridCols}`;
		if (hasAutoFittedRef.current === mapKey) return;
		hasAutoFittedRef.current = mapKey;
		const gridPixelW = room.gridCols * cellSize;
		if (containerWidth < gridPixelW + 32) {
			const fitted = Math.max(.45, Math.min(1, +((containerWidth - 28) / gridPixelW).toFixed(2)));
			setZoom(fitted);
			setPan({
				x: 0,
				y: 0
			});
		}
	}, [room, containerWidth]);
	function getCanvasHeight(width, gridRows) {
		if (width < 640) return Math.max(320, Math.min(440, Math.round(gridRows * cellSize * zoom) + 40));
		return Math.max(460, Math.min(620, gridRows * cellSize + 36));
	}
	function handleFitMap() {
		if (!room) return;
		const width = containerRef.current?.clientWidth || containerWidth || 800;
		const gridPixelW = room.gridCols * cellSize;
		const fitted = width < gridPixelW + 32 ? Math.max(.45, Math.min(1, +((width - 28) / gridPixelW).toFixed(2))) : 1;
		setZoom(fitted);
		setPan({
			x: 0,
			y: 0
		});
	}
	const activeToken = room && room.tokens.length > 0 ? room.tokens[room.activeTurnIndex % room.tokens.length] : null;
	const selectedToken = room?.tokens.find((t) => t.id === selectedTokenId) ?? null;
	const lastAoEHits = (0, import_react.useMemo)(() => {
		if (!room || room.aoeTemplates.length === 0) return [];
		const latest = room.aoeTemplates[room.aoeTemplates.length - 1];
		return getTokensInAoE(latest, room.tokens, room.system);
	}, [room]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container || !room) return;
		const width = container.clientWidth || containerWidth;
		if (width <= 0) return;
		const height = getCanvasHeight(width, room.gridRows);
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.save();
		ctx.scale(dpr, dpr);
		ctx.fillStyle = isDarkMode ? "#111014" : "#F1E8D8";
		ctx.fillRect(0, 0, width, height);
		const gridPixelW = room.gridCols * cellSize;
		const gridPixelH = room.gridRows * cellSize;
		const offsetX = Math.max(14, (width - gridPixelW * zoom) / 2) + pan.x;
		const offsetY = Math.max(20, (height - gridPixelH * zoom) / 2) + pan.y;
		ctx.translate(offsetX, offsetY);
		ctx.scale(zoom, zoom);
		ctx.fillStyle = isDarkMode ? "#1B1921" : "#ffffff";
		ctx.fillRect(0, 0, gridPixelW, gridPixelH);
		if (roomBgImageEl && roomBgImageEl.naturalWidth > 0 && roomBgImageEl.naturalHeight > 0) {
			const drawRect = computeBackgroundDrawRect(roomBgImageEl.naturalWidth, roomBgImageEl.naturalHeight, gridPixelW, gridPixelH, room.backgroundFit ?? "stretch", {
				gridCols: room.gridCols,
				gridRows: room.gridRows,
				offsetX: room.backgroundOffsetX,
				offsetY: room.backgroundOffsetY,
				scale: room.backgroundScale
			});
			ctx.save();
			ctx.beginPath();
			ctx.rect(0, 0, gridPixelW, gridPixelH);
			ctx.clip();
			ctx.globalAlpha = room.backgroundOpacity ?? .85;
			ctx.drawImage(roomBgImageEl, drawRect.sx, drawRect.sy, drawRect.sw, drawRect.sh, drawRect.dx, drawRect.dy, drawRect.dw, drawRect.dh);
			ctx.restore();
		}
		for (const [key, terrain] of Object.entries(room.terrain)) {
			const [cx, cy] = key.split(",").map(Number);
			if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
			if (cx < 0 || cy < 0 || cx >= room.gridCols || cy >= room.gridRows) continue;
			drawTerrainTile(ctx, cx * cellSize, cy * cellSize, cellSize, terrain, isDarkMode);
		}
		ctx.strokeStyle = roomBgImageEl ? isDarkMode ? "rgba(226, 232, 240, 0.34)" : "rgba(15, 23, 42, 0.28)" : isDarkMode ? "rgba(148, 163, 184, 0.16)" : "rgba(15, 23, 42, 0.1)";
		ctx.lineWidth = 1;
		for (let x = 0; x <= room.gridCols; x++) {
			ctx.beginPath();
			ctx.moveTo(x * cellSize, 0);
			ctx.lineTo(x * cellSize, gridPixelH);
			ctx.stroke();
		}
		for (let y = 0; y <= room.gridRows; y++) {
			ctx.beginPath();
			ctx.moveTo(0, y * cellSize);
			ctx.lineTo(gridPixelW, y * cellSize);
			ctx.stroke();
		}
		drawCustomMapGrids(ctx, room.customGrids, cellSize, {
			showLabels: true,
			showHandles: false
		});
		ctx.fillStyle = isDarkMode ? "#A99E8D" : "#64748b";
		ctx.font = "10px \"JetBrains Mono\", monospace";
		ctx.textAlign = "center";
		for (let x = 0; x < room.gridCols; x++) ctx.fillText(getColumnLabel(x), x * cellSize + cellSize / 2, -6);
		ctx.textAlign = "right";
		for (let y = 0; y < room.gridRows; y++) ctx.fillText(String(y + 1), -6, y * cellSize + cellSize / 2 + 3);
		for (const aoe of room.aoeTemplates) {
			ctx.save();
			ctx.fillStyle = "rgba(106, 50, 168, 0.24)";
			ctx.strokeStyle = "#9E6BE0";
			ctx.lineWidth = 2;
			const ox = aoe.originX * cellSize + cellSize / 2;
			const oy = aoe.originY * cellSize + cellSize / 2;
			const radiusPx = aoe.sizeFt / 5 * cellSize;
			if (aoe.shape === "sphere") {
				ctx.beginPath();
				ctx.arc(ox, oy, radiusPx, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();
			} else if (aoe.shape === "cube") {
				ctx.fillRect(ox - radiusPx / 2, oy - radiusPx / 2, radiusPx, radiusPx);
				ctx.strokeRect(ox - radiusPx / 2, oy - radiusPx / 2, radiusPx, radiusPx);
			} else if (aoe.shape === "cone") {
				const angle = Math.atan2(aoe.targetY - aoe.originY, aoe.targetX - aoe.originX);
				ctx.beginPath();
				ctx.moveTo(ox, oy);
				ctx.arc(ox, oy, radiusPx, angle - .55, angle + .55);
				ctx.closePath();
				ctx.fill();
				ctx.stroke();
			} else if (aoe.shape === "line") {
				const angle = Math.atan2(aoe.targetY - aoe.originY, aoe.targetX - aoe.originX);
				ctx.translate(ox, oy);
				ctx.rotate(angle);
				ctx.fillRect(0, -17.6, radiusPx, cellSize * .8);
				ctx.strokeRect(0, -17.6, radiusPx, cellSize * .8);
			}
			ctx.restore();
		}
		if (draggingTokenId && dragHoverCell) {
			const tok = room.tokens.find((t) => t.id === draggingTokenId);
			if (tok) {
				const px = dragHoverCell.x * cellSize;
				const py = dragHoverCell.y * cellSize;
				ctx.strokeStyle = "#D99A32";
				ctx.lineWidth = 2;
				ctx.setLineDash([4, 4]);
				ctx.strokeRect(px + 2, py + 2, tok.sizeSquares * cellSize - 4, tok.sizeSquares * cellSize - 4);
				ctx.setLineDash([]);
				const distFt = calculateGridDistanceFt(tok.x, tok.y, dragHoverCell.x, dragHoverCell.y, room.system);
				ctx.fillStyle = "#111014";
				ctx.fillRect(px, py - 20, 48, 18);
				ctx.fillStyle = "#F1E8D8";
				ctx.font = "11px \"JetBrains Mono\", monospace";
				ctx.textAlign = "center";
				ctx.fillText(`${distFt} ft`, px + 24, py - 7);
			}
		}
		for (const token of room.tokens) {
			if (userRole === "Player" && room.fog[`${token.x},${token.y}`]) continue;
			const sizePx = token.sizeSquares * cellSize;
			const px = token.x * cellSize;
			const py = token.y * cellSize;
			const cx = px + sizePx / 2;
			const cy = py + sizePx / 2;
			const radius = sizePx * .38;
			const isActiveTurn = activeToken?.id === token.id;
			const isSelected = selectedTokenId === token.id;
			const isMyCharacter = userRole === "Player" && isOwnedByCurrentPlayer(token);
			if (isActiveTurn) {
				ctx.strokeStyle = "#D99A32";
				ctx.lineWidth = 3;
				ctx.beginPath();
				ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
				ctx.stroke();
			}
			if (isMyCharacter) {
				ctx.strokeStyle = "#10b981";
				ctx.lineWidth = 2.5;
				ctx.setLineDash([4, 3]);
				ctx.beginPath();
				ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
				ctx.stroke();
				ctx.setLineDash([]);
			}
			ctx.fillStyle = token.color;
			ctx.beginPath();
			ctx.arc(cx, cy, radius, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = isSelected ? "#ffffff" : "rgba(15, 23, 42, 0.7)";
			ctx.lineWidth = isSelected ? 3 : 1.5;
			ctx.stroke();
			ctx.fillStyle = "#ffffff";
			ctx.font = `bold ${token.sizeSquares > 1 ? 15 : 12}px "Plus Jakarta Sans", sans-serif`;
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			const initials = token.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
			ctx.fillText(initials, cx, cy);
			const hpRatio = Math.max(0, Math.min(1, token.hpCurrent / token.hpMax));
			const barW = sizePx - 10;
			const barX = px + 5;
			const barY = py + sizePx - 8;
			ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
			ctx.fillRect(barX, barY, barW, 4);
			ctx.fillStyle = hpRatio > .5 ? "#16a34a" : hpRatio > .25 ? "#d97706" : "#dc2626";
			ctx.fillRect(barX, barY, barW * hpRatio, 4);
		}
		drawFogOfWarLayer(ctx, room.fog, room.gridCols, room.gridRows, cellSize, {
			viewerRole: userRole,
			isDarkMode
		});
		if (rulerStart && rulerEnd) {
			const sx = rulerStart.x * cellSize + cellSize / 2;
			const sy = rulerStart.y * cellSize + cellSize / 2;
			const ex = rulerEnd.x * cellSize + cellSize / 2;
			const ey = rulerEnd.y * cellSize + cellSize / 2;
			ctx.strokeStyle = "#E85B24";
			ctx.lineWidth = 2.5;
			ctx.beginPath();
			ctx.moveTo(sx, sy);
			ctx.lineTo(ex, ey);
			ctx.stroke();
			const distFt = calculateGridDistanceFt(rulerStart.x, rulerStart.y, rulerEnd.x, rulerEnd.y, room.system);
			const midX = (sx + ex) / 2;
			const midY = (sy + ey) / 2;
			ctx.fillStyle = "#111014";
			ctx.fillRect(midX - 28, midY - 12, 56, 22);
			ctx.fillStyle = "#F1E8D8";
			ctx.font = "bold 11px \"JetBrains Mono\", monospace";
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillText(`${distFt} ft`, midX, midY - 1);
		}
		ctx.restore();
	}, [
		room,
		zoom,
		pan,
		containerWidth,
		isDarkMode,
		selectedTokenId,
		activeToken?.id,
		draggingTokenId,
		dragHoverCell,
		rulerStart,
		rulerEnd,
		userRole,
		activeCharacterId,
		userName,
		roomBgImageEl
	]);
	function clientToGridCell(clientX, clientY) {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container || !room) return null;
		const rect = canvas.getBoundingClientRect();
		const width = container.clientWidth || containerWidth;
		const height = getCanvasHeight(width, room.gridRows);
		const gridPixelW = room.gridCols * cellSize;
		const gridPixelH = room.gridRows * cellSize;
		const offsetX = Math.max(14, (width - gridPixelW * zoom) / 2) + pan.x;
		const offsetY = Math.max(20, (height - gridPixelH * zoom) / 2) + pan.y;
		const gx = Math.floor((clientX - rect.left - offsetX) / (cellSize * zoom));
		const gy = Math.floor((clientY - rect.top - offsetY) / (cellSize * zoom));
		if (gx < 0 || gy < 0 || gx >= room.gridCols || gy >= room.gridRows) return null;
		return {
			x: gx,
			y: gy
		};
	}
	function handlePointerDown(e) {
		if (!room) return;
		if (userRole === "Player" && room.playersCanViewMap === false) return;
		try {
			e.currentTarget.setPointerCapture?.(e.pointerId);
		} catch {}
		activePointersRef.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		if (activePointersRef.current.size >= 2) {
			const pts = Array.from(activePointersRef.current.values());
			const metrics = computePinchMetrics(pts[0], pts[1]);
			pinchStartRef.current = {
				distance: metrics.distance,
				centerX: metrics.centerX,
				centerY: metrics.centerY,
				zoom,
				panX: pan.x,
				panY: pan.y
			};
			if (firstFingerEditRef.current) {
				const edit = firstFingerEditRef.current;
				firstFingerEditRef.current = null;
				if (edit.kind === "terrain") onPaintTerrain(edit.key, edit.prev);
				else onToggleFog(edit.key, edit.prevHidden);
			}
			isPointerDownRef.current = false;
			primaryPointerIdRef.current = null;
			panStartRef.current = null;
			setDraggingTokenId(null);
			setDragHoverCell(null);
			setRulerStart(null);
			setRulerEnd(null);
			return;
		}
		isPointerDownRef.current = true;
		primaryPointerIdRef.current = e.pointerId;
		if (tool === "pan") {
			panStartRef.current = {
				clientX: e.clientX,
				clientY: e.clientY,
				panX: pan.x,
				panY: pan.y
			};
			return;
		}
		const cell = clientToGridCell(e.clientX, e.clientY);
		if (!cell) return;
		if (userRole === "GM" && armedMonsterId) {
			const armed = (room.onDeckMonsters ?? []).find((m) => m.monsterId === armedMonsterId);
			if (armed) {
				onPlaceOnDeckMonster(armed, cell, true);
				if (armed.quantity <= 1) setArmedMonsterId(null);
				return;
			}
		}
		if (tool === "select") {
			const hit = room.tokens.find((t) => {
				if (userRole === "Player" && room.fog[`${t.x},${t.y}`]) return false;
				return cell.x >= t.x && cell.x < t.x + t.sizeSquares && cell.y >= t.y && cell.y < t.y + t.sizeSquares;
			});
			if (hit) {
				if (!isOwnedByCurrentPlayer(hit)) {
					showNotice("You can only interact with your own character token placed on the map.");
					return;
				}
				setSelectedTokenId(hit.id);
				setDraggingTokenId(hit.id);
				setDragHoverCell(cell);
			} else if (selectedTokenId) {
				const selected = room.tokens.find((t) => t.id === selectedTokenId);
				if (selected && isOwnedByCurrentPlayer(selected)) onMoveToken(selectedTokenId, cell.x, cell.y);
			}
		} else if (tool === "terrain" && userRole === "GM") {
			const key = `${cell.x},${cell.y}`;
			firstFingerEditRef.current = {
				kind: "terrain",
				key,
				prev: room.terrain[key] ?? "none"
			};
			onPaintTerrain(key, brushTerrain);
		} else if (tool === "fog" && userRole === "GM") {
			const key = `${cell.x},${cell.y}`;
			firstFingerEditRef.current = {
				kind: "fog",
				key,
				prevHidden: Boolean(room.fog[key])
			};
			onToggleFog(key, fogPaintMode === "hide");
		} else if (tool === "aoe" && userRole === "GM") {
			setRulerStart(cell);
			setRulerEnd(cell);
		} else if (tool === "measure") {
			setRulerStart(cell);
			setRulerEnd(cell);
		}
	}
	function handlePointerMove(e) {
		if (!room) return;
		if (userRole === "Player" && room.playersCanViewMap === false) return;
		if (activePointersRef.current.has(e.pointerId)) activePointersRef.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
			const pts = Array.from(activePointersRef.current.values());
			const metrics = computePinchMetrics(pts[0], pts[1]);
			const next = computePinchZoomAndPan({
				startDistance: pinchStartRef.current.distance,
				currentDistance: metrics.distance,
				startCenterX: pinchStartRef.current.centerX,
				startCenterY: pinchStartRef.current.centerY,
				currentCenterX: metrics.centerX,
				currentCenterY: metrics.centerY,
				startZoom: pinchStartRef.current.zoom,
				startPanX: pinchStartRef.current.panX,
				startPanY: pinchStartRef.current.panY,
				minZoom: .5,
				maxZoom: 2.2
			});
			setZoom(next.zoom);
			setPan({
				x: next.panX,
				y: next.panY
			});
			return;
		}
		if (primaryPointerIdRef.current !== null && e.pointerId !== primaryPointerIdRef.current) return;
		const pointerActive = isPointerDownRef.current || e.buttons === 1;
		if (tool === "pan" && panStartRef.current && pointerActive) {
			const dx = e.clientX - panStartRef.current.clientX;
			const dy = e.clientY - panStartRef.current.clientY;
			setPan({
				x: panStartRef.current.panX + dx,
				y: panStartRef.current.panY + dy
			});
			return;
		}
		const cell = clientToGridCell(e.clientX, e.clientY);
		if (!cell) return;
		if (draggingTokenId) setDragHoverCell(cell);
		else if ((tool === "measure" || tool === "aoe" && userRole === "GM") && rulerStart && pointerActive) setRulerEnd(cell);
		else if (tool === "terrain" && userRole === "GM" && pointerActive) onPaintTerrain(`${cell.x},${cell.y}`, brushTerrain);
		else if (tool === "fog" && userRole === "GM" && pointerActive) onToggleFog(`${cell.x},${cell.y}`, fogPaintMode === "hide");
	}
	function handlePointerUp(e) {
		activePointersRef.current.delete(e.pointerId);
		try {
			e.currentTarget.releasePointerCapture?.(e.pointerId);
		} catch {}
		if (pinchStartRef.current) {
			if (activePointersRef.current.size < 2) pinchStartRef.current = null;
			isPointerDownRef.current = false;
			primaryPointerIdRef.current = null;
			panStartRef.current = null;
			return;
		}
		isPointerDownRef.current = false;
		firstFingerEditRef.current = null;
		primaryPointerIdRef.current = null;
		panStartRef.current = null;
		if (!room) return;
		const cell = clientToGridCell(e.clientX, e.clientY);
		if (draggingTokenId && cell) {
			const tok = room.tokens.find((t) => t.id === draggingTokenId);
			if (tok && isOwnedByCurrentPlayer(tok)) onMoveToken(draggingTokenId, cell.x, cell.y);
		}
		setDraggingTokenId(null);
		setDragHoverCell(null);
		if (tool === "aoe" && userRole === "GM" && rulerStart) {
			const target = cell ?? rulerStart;
			onAddAoE({
				id: `aoe-${Date.now()}`,
				shape: aoeShape,
				originX: rulerStart.x,
				originY: rulerStart.y,
				targetX: target.x,
				targetY: target.y,
				sizeFt: aoeSizeFt,
				label: `${aoeSizeFt}-ft ${aoeShape}`,
				color: "#be123c"
			});
			setRulerStart(null);
			setRulerEnd(null);
		}
	}
	function handlePointerCancel(e) {
		if (e) activePointersRef.current.delete(e.pointerId);
		else activePointersRef.current.clear();
		pinchStartRef.current = null;
		isPointerDownRef.current = false;
		firstFingerEditRef.current = null;
		primaryPointerIdRef.current = null;
		panStartRef.current = null;
		setDraggingTokenId(null);
		setDragHoverCell(null);
	}
	function handleExportMap() {
		if (!room) return;
		const blob = new Blob([JSON.stringify({
			name: room.name,
			gridCols: room.gridCols,
			gridRows: room.gridRows,
			terrain: room.terrain,
			fog: room.fog,
			customGrids: room.customGrids
		}, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${room.name.toLowerCase().replace(/\s+/g, "-")}.json`;
		a.click();
		URL.revokeObjectURL(url);
	}
	function handleCreateToken(e) {
		e.preventDefault();
		if (!room || !newTokenName.trim()) return;
		onUpsertToken({
			id: `tok-${Date.now()}`,
			name: newTokenName.trim(),
			kind: newTokenKind,
			system: room.system,
			x: 4,
			y: 5,
			sizeSquares: 1,
			color: newTokenKind === "pc" ? "#1d4ed8" : "#9f1239",
			hpCurrent: Math.max(1, newTokenHp),
			hpMax: Math.max(1, newTokenHp),
			ac: Math.max(5, newTokenAc),
			initiative: 10,
			initMod: 2,
			actionsRemaining: room.system === "pf2e" ? 3 : 1,
			maxActions: room.system === "pf2e" ? 3 : 1,
			conditions: []
		});
		setNewTokenName("");
		setShowAddToken(false);
	}
	const campaignMaps = (0, import_react.useMemo)(() => {
		if (!activeCampaign) return savedMaps;
		return savedMaps.filter((m) => m.campaignId === activeCampaign.id);
	}, [savedMaps, activeCampaign]);
	const allowedPlayerMaps = (0, import_react.useMemo)(() => {
		return campaignMaps.filter((m) => m.visibleToPlayers === true);
	}, [campaignMaps]);
	const connectedPlayersCount = (0, import_react.useMemo)(() => (room?.connectedUsers ?? []).filter((u) => u.role === "Player").length, [room?.connectedUsers]);
	const myPlacedToken = (0, import_react.useMemo)(() => (room?.tokens ?? []).find((t) => isOwnedByCurrentPlayer(t)) ?? null, [
		room?.tokens,
		activeCharacterId,
		userName,
		userRole
	]);
	if (!room) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-8 text-center text-slate-600 dark:text-slate-400",
		children: "Connecting to real-time combat table..."
	});
	const sortedTokens = [...room.tokens].sort((a, b) => b.initiative - a.initiative);
	const visibleTokensForList = userRole === "GM" ? sortedTokens : sortedTokens.filter((t) => !room.fog[`${t.x},${t.y}`]);
	const mapVisibleToPlayers = room.playersCanViewMap !== false;
	const foggedTileCount = Object.values(room.fog).filter(Boolean).length;
	const toolbarItems = [
		[
			"select",
			"Move / Select",
			"Move",
			Hand,
			false
		],
		[
			"pan",
			"Pan Map",
			"Pan",
			Move,
			false
		],
		[
			"terrain",
			"Obstacles & Terrain",
			"Obstacles",
			Brush,
			true
		],
		[
			"fog",
			"Fog of War",
			"Fog",
			EyeOff,
			true
		],
		[
			"aoe",
			"AoE Template",
			"AoE",
			Flame,
			true
		],
		[
			"measure",
			"Measure Ruler",
			"Ruler",
			Ruler,
			false
		]
	].filter((item) => userRole === "GM" || !item[4]);
	const activeMapMatch = campaignMaps.find((m) => room.activeMapId && m.id === room.activeMapId || m.name === room.name);
	const onDeckMonsters = room.onDeckMonsters ?? [];
	const onDeckTotal = totalOnDeckCount(onDeckMonsters);
	const armedMonster = userRole === "GM" && armedMonsterId ? onDeckMonsters.find((m) => m.monsterId === armedMonsterId) ?? null : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl font-semibold text-slate-900 dark:text-slate-100",
						children: userRole === "Player" && !mapVisibleToPlayers ? "Campaign Battlemap (DM Preparing)" : room.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: [
							"Room ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular",
								children: room.roomId
							}),
							" ·",
							" ",
							connected ? "Live Sync Active" : "Reconnecting...",
							" ·",
							" ",
							room.connectedUsers.length,
							" connected",
							activeCampaign ? ` · ${activeCampaign.name}` : ""
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							if (roomInput.trim()) onChangeRoomId(roomInput.trim());
						},
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							"aria-label": "Combat Room Code",
							value: roomInput,
							onChange: (e) => setRoomInput(e.target.value),
							className: "w-32 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-xs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: "Join Room"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							onOpenMonsterCodex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenMonsterCodex,
								className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), "Add Creature"]
							}),
							onOpenNpcCodex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenNpcCodex,
								className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-semibold transition-colors whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), "Add NPC"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSetMapPlayerVisibility(!mapVisibleToPlayers),
								className: `min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${mapVisibleToPlayers ? "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200" : "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"}`,
								children: mapVisibleToPlayers ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Players Can View Map"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), "Map Hidden from Players"] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Combat Ruleset",
								value: room.system,
								onChange: (e) => onChangeSystem(e.target.value),
								className: "min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium",
								children: [
									"5e-2024",
									"5e-2014",
									"pf2e",
									"pf1e"
								].map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sys,
									children: SYSTEM_LABELS[sys]
								}, sys))
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChangeUserRole(userRole === "GM" ? "Player" : "GM"),
							className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [
								userRole === "GM" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }),
								"View: ",
								userRole
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 pl-2 border-l border-slate-200 dark:border-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-600 dark:text-slate-300",
								children: room.connectedUsers.map((u) => u.name).join(", ") || "Solo"
							})]
						})
					]
				})]
			}),
			userRole === "Player" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-slate-700 dark:text-slate-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Player Mode:" }),
						" ",
						myPlacedToken ? `You control ${myPlacedToken.name} (highlighted with a dashed emerald ring). Drag or tap squares to move only your character.` : "Waiting for the Dungeon Master to place your character token on this map. Fog of War updates live."
					] })]
				}), interactionNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					role: "status",
					className: "font-medium text-rose-700 dark:text-rose-400",
					children: interactionNotice
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 xl:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xl:col-span-8 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
								children: toolbarItems.map(([id, label, shortLabel, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setTool(id);
										setRulerStart(null);
										setRulerEnd(null);
									},
									className: `min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${tool === id ? "bg-rose-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sm:hidden",
											children: shortLabel
										})
									]
								}, id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-1.5 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Zoom out map",
										onClick: () => setZoom((z) => Math.max(.45, +(z - .15).toFixed(2))),
										className: "min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-xs w-12 text-center",
										children: [Math.round(zoom * 100), "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Zoom in map",
										onClick: () => setZoom((z) => Math.min(1.6, +(z + .15).toFixed(2))),
										className: "min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleFitMap,
										className: "min-h-[40px] sm:min-h-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
										children: "Fit"
									})
								]
							})]
						}),
						userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [campaignMaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "whitespace-nowrap",
											children: "Map:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": "Active Campaign Map",
											value: activeMapMatch ? activeMapMatch.id : "__current__",
											onChange: (e) => {
												const chosen = campaignMaps.find((m) => m.id === e.target.value);
												if (!chosen) return;
												hasAutoFittedRef.current = null;
												onLoadMapPreset({
													id: chosen.id,
													name: chosen.name,
													gridCols: chosen.gridCols,
													gridRows: chosen.gridRows,
													terrain: chosen.terrain,
													fog: chosen.fog,
													visibleToPlayers: chosen.visibleToPlayers !== false,
													stagedMonsters: chosen.stagedMonsters,
													backgroundImageUrl: chosen.backgroundImageUrl,
													backgroundFileName: chosen.backgroundFileName,
													backgroundFileType: chosen.backgroundFileType,
													backgroundOpacity: chosen.backgroundOpacity,
													backgroundFit: chosen.backgroundFit,
													backgroundOffsetX: chosen.backgroundOffsetX,
													backgroundOffsetY: chosen.backgroundOffsetY,
													backgroundScale: chosen.backgroundScale,
													customGrids: chosen.customGrids
												});
											},
											className: "min-h-[38px] sm:min-h-[32px] max-w-[200px] sm:max-w-[240px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-slate-100",
											children: [!activeMapMatch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "__current__",
												children: room.name
											}), campaignMaps.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: m.id,
												children: [
													m.name,
													" (",
													m.gridCols,
													"×",
													m.gridRows,
													")"
												]
											}, m.id))]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "whitespace-nowrap",
										children: "Size:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Map Size Preset",
										value: MAP_SIZE_PRESETS.some((p) => p.cols === room.gridCols && p.rows === room.gridRows) ? `${room.gridCols}x${room.gridRows}` : "custom",
										onChange: (e) => {
											const val = e.target.value;
											if (val === "custom") return;
											const [c, r] = val.split("x").map(Number);
											if (c && r) {
												setCustomCols(c);
												setCustomRows(r);
												onResizeMap(c, r);
												hasAutoFittedRef.current = null;
											}
										},
										className: "min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100",
										children: [MAP_SIZE_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: `${preset.cols}x${preset.rows}`,
											children: [
												preset.label,
												" (",
												preset.cols * 5,
												"×",
												preset.rows * 5,
												" ft)"
											]
										}, preset.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "custom",
											children: [
												"Custom (",
												room.gridCols,
												"×",
												room.gridRows,
												")"
											]
										})]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: (e) => {
									e.preventDefault();
									onResizeMap(customCols, customRows);
									hasAutoFittedRef.current = null;
								},
								className: "flex flex-wrap items-center gap-1.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1 text-slate-500 dark:text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cols" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 8,
											max: 36,
											"aria-label": "Grid Columns",
											value: customCols,
											onChange: (e) => setCustomCols(Number(e.target.value) || 16),
											className: "w-14 min-h-[36px] sm:min-h-[30px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-slate-900 dark:text-slate-100"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "×"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1 text-slate-500 dark:text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rows" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 8,
											max: 30,
											"aria-label": "Grid Rows",
											value: customRows,
											onChange: (e) => setCustomRows(Number(e.target.value) || 12),
											className: "w-14 min-h-[36px] sm:min-h-[30px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular text-slate-900 dark:text-slate-100"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "min-h-[36px] sm:min-h-[30px] px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-rose-700 dark:hover:bg-rose-700 text-xs font-medium transition-colors whitespace-nowrap",
										children: "Apply Size"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 hidden md:inline pl-1",
										children: [
											room.gridCols * 5,
											"×",
											room.gridRows * 5,
											" ft"
										]
									})
								]
							})]
						}),
						userRole === "GM" && tool === "terrain" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-300",
									children: "Paint Obstacles, Doors & Terrain (tap or drag on grid):"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClearTerrain,
									className: "text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap shrink-0",
									children: "Clear All Obstacles"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
								children: TERRAIN_PALETTE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setBrushTerrain(item.type),
									className: `min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border whitespace-nowrap shrink-0 ${brushTerrain === item.type ? "border-rose-700 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-3 h-3 rounded-xs border border-slate-400 shrink-0",
										style: { backgroundColor: item.swatch }
									}), item.label]
								}, item.type))
							})]
						}),
						userRole === "GM" && tool === "fog" && (() => {
							const mainKeys = getMainGridAllCellKeys(room.gridCols, room.gridRows);
							const mainStats = getFogStatsForKeys(room.fog, mainKeys);
							const roomGrids = room.customGrids ?? [];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"aria-label": "Fog of War Controls",
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setFogPaintMode("hide"),
												className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${fogPaintMode === "hide" ? "bg-slate-900 text-white dark:bg-rose-700" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,
												children: "+ Add Fog (Conceal)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setFogPaintMode("reveal"),
												className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${fogPaintMode === "reveal" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,
												children: "− Subtract Fog (Reveal)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-500 dark:text-slate-400 font-mono-tabular",
												children: [
													foggedTileCount,
													"/",
													mainStats.totalCount,
													" fogged · Real-time player sync"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onCoverAllFog,
											className: "min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
											children: "Cover Entire Map"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onClearFog,
											className: "min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 whitespace-nowrap",
											children: "Reveal Entire Map"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-slate-800 dark:text-slate-200",
											children: [
												"Fog of War by Grid (",
												1 + roomGrids.length,
												" ",
												roomGrids.length === 0 ? "grid" : "grids",
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500 dark:text-slate-400",
											children: "Remove or cover Fog of War on each individual grid independently."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-xs bg-slate-400 shrink-0" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-semibold text-slate-900 dark:text-slate-100 truncate",
															children: "Main Grid"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0",
															children: [
																room.gridCols,
																"×",
																room.gridRows
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[11px] font-mono-tabular font-semibold shrink-0 ${mainStats.anyFogged ? "text-amber-400" : "text-emerald-400"}`,
													children: mainStats.anyFogged ? `${mainStats.foggedCount}/${mainStats.totalCount}` : "Clear"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": "Remove Fog from Main Grid",
													disabled: !mainStats.anyFogged,
													onClick: onClearFog,
													className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap",
													children: "Remove Fog"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": "Cover Fog on Main Grid",
													disabled: mainStats.allFogged,
													onClick: onCoverAllFog,
													className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap",
													children: "Cover Fog"
												})]
											})]
										}), roomGrids.map((g) => {
											const gKeys = getGridCellKeysForCustomGrid(g, room.gridCols, room.gridRows);
											const gStats = getFogStatsForKeys(room.fog, gKeys);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 min-w-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "w-2.5 h-2.5 rounded-xs shrink-0",
																style: { backgroundColor: g.color }
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-semibold text-slate-900 dark:text-slate-100 truncate",
																children: g.label
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0",
																children: [
																	g.cols,
																	"×",
																	g.rows
																]
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[11px] font-mono-tabular font-semibold shrink-0 ${gStats.anyFogged ? "text-amber-400" : "text-emerald-400"}`,
														children: gStats.anyFogged ? `${gStats.foggedCount}/${gStats.totalCount}` : "Clear"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Remove Fog from ${g.label}`,
														disabled: !gStats.anyFogged,
														onClick: () => onSetFogRegion(gKeys, false),
														className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap",
														children: "Remove Fog"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Cover Fog on ${g.label}`,
														disabled: gStats.allFogged || gKeys.length === 0,
														onClick: () => onSetFogRegion(gKeys, true),
														className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap",
														children: "Cover Fog"
													})]
												})]
											}, g.id);
										})]
									})]
								})]
							});
						})(),
						userRole === "GM" && tool !== "fog" && foggedTileCount > 0 && (room.customGrids?.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-label": "Quick Grid Fog Reveal",
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }),
										"Fog Active (",
										foggedTileCount,
										" sq):"
									]
								}), (room.customGrids ?? []).map((g) => {
									const gKeys = getGridCellKeysForCustomGrid(g, room.gridCols, room.gridRows);
									const gStats = getFogStatsForKeys(room.fog, gKeys);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSetFogRegion(gKeys, !gStats.anyFogged),
										className: `min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap transition-colors ${gStats.anyFogged ? "border-emerald-500/60 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50" : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-2 h-2 rounded-xs shrink-0",
											style: { backgroundColor: g.color }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: gStats.anyFogged ? `Remove Fog: ${g.label}` : `Cover: ${g.label}` })]
									}, g.id);
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTool("fog"),
								className: "text-xs font-semibold text-amber-400 hover:underline whitespace-nowrap",
								children: "Open Fog Tools"
							})]
						}),
						userRole === "GM" && tool === "aoe" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500",
										children: "Shape:"
									}),
									[
										"sphere",
										"cone",
										"line",
										"cube"
									].map((shape) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setAoeShape(shape),
										className: `px-2.5 py-1 rounded text-xs font-medium capitalize border ${aoeShape === shape ? "bg-rose-700 text-white border-rose-700" : "border-slate-200 dark:border-slate-700"}`,
										children: shape
									}, shape)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										"aria-label": "AoE Radius or Length",
										value: aoeSizeFt,
										onChange: (e) => setAoeSizeFt(Number(e.target.value)),
										className: "px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono-tabular",
										children: [
											10,
											15,
											20,
											30,
											40,
											60
										].map((ft) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: ft,
											children: [ft, " ft"]
										}, ft))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500",
										children: "Drag or click on grid to place"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [room.aoeTemplates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-medium text-rose-700 dark:text-rose-400",
									children: [
										"Affected tokens:",
										" ",
										lastAoEHits.map((t) => t.name).join(", ") || "None"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClearAoEs,
									className: "text-xs font-medium text-slate-600 dark:text-slate-300 hover:underline",
									children: "Clear AoEs"
								})]
							})]
						}),
						armedMonster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-950 dark:text-rose-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["Placing ", armedMonster.name] }),
									" (",
									armedMonster.size,
									" ·",
									" ",
									armedMonster.crOrLevel,
									" · ×",
									armedMonster.quantity,
									" on deck) — click or tap any square on the map to drop it there."
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setArmedMonsterId(null),
								className: "min-h-[32px] px-2.5 py-1 rounded-lg border border-rose-300 dark:border-rose-700 bg-white dark:bg-slate-900 text-rose-900 dark:text-rose-200 font-medium whitespace-nowrap",
								children: "Cancel Placement"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: containerRef,
							className: "relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden",
							children: userRole === "Player" && !mapVisibleToPlayers ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-h-[360px] sm:min-h-[480px] flex flex-col items-center justify-center p-8 text-center bg-slate-950 text-slate-200 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-6 h-6 text-amber-400" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-semibold text-white",
										children: "Map Hidden by Dungeon Master"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-slate-400 max-w-md",
										children: "The campaign creator hasn't enabled player visibility for the active battlemap yet. As soon as the DM allows this map, it will appear here automatically in real time."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: canvasRef,
								"data-testid": "tactical-map-canvas",
								onPointerDown: handlePointerDown,
								onPointerMove: handlePointerMove,
								onPointerUp: handlePointerUp,
								onPointerCancel: handlePointerCancel,
								className: `block w-full touch-none ${armedMonster ? "cursor-crosshair" : tool === "pan" ? "cursor-grab active:cursor-grabbing" : tool === "select" ? "cursor-pointer" : "cursor-crosshair"}`
							})
						}),
						userRole === "GM" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-4 h-4 text-slate-500" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-slate-500",
										children: activeCampaign ? `${activeCampaign.name} Maps:` : "Maps:"
									}),
									campaignMaps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: "No maps in this campaign yet."
									}) : campaignMaps.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											hasAutoFittedRef.current = null;
											onLoadMapPreset({
												id: m.id,
												name: m.name,
												gridCols: m.gridCols,
												gridRows: m.gridRows,
												terrain: m.terrain,
												fog: m.fog,
												visibleToPlayers: m.visibleToPlayers !== false,
												stagedMonsters: m.stagedMonsters,
												backgroundImageUrl: m.backgroundImageUrl,
												backgroundFileName: m.backgroundFileName,
												backgroundFileType: m.backgroundFileType,
												backgroundOpacity: m.backgroundOpacity,
												backgroundFit: m.backgroundFit,
												backgroundOffsetX: m.backgroundOffsetX,
												backgroundOffsetY: m.backgroundOffsetY,
												backgroundScale: m.backgroundScale,
												customGrids: m.customGrids
											});
										},
										className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-medium whitespace-nowrap transition-colors ${room.activeMapId === m.id || room.name === m.name ? "border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200" : "border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
										children: [m.visibleToPlayers === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3 h-3 text-amber-600 dark:text-amber-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3 text-emerald-600 dark:text-emerald-400" }), m.name]
									}, m.id))
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									onOpenInMapEditor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenInMapEditor,
										className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brush, { className: "w-3.5 h-3.5" }), "Open Map Editor"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Save map as...",
										value: newMapName,
										onChange: (e) => setNewMapName(e.target.value),
										className: "w-36 min-h-[38px] sm:min-h-[30px] px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async () => {
											if (!newMapName.trim()) return;
											await onSaveMap({
												name: newMapName.trim(),
												description: "Saved from Combat Table",
												gridCols: room.gridCols,
												gridRows: room.gridRows,
												terrain: room.terrain,
												fog: room.fog,
												campaignId: activeCampaign?.id,
												visibleToPlayers: mapVisibleToPlayers,
												backgroundImageUrl: room.backgroundImageUrl,
												backgroundFileName: room.backgroundFileName,
												backgroundFileType: room.backgroundFileType,
												backgroundOpacity: room.backgroundOpacity,
												backgroundFit: room.backgroundFit,
												backgroundOffsetX: room.backgroundOffsetX,
												backgroundOffsetY: room.backgroundOffsetY,
												backgroundScale: room.backgroundScale,
												customGrids: room.customGrids
											});
											setNewMapName("");
										},
										className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), "Save"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleExportMap,
										className: "min-h-[38px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Export JSON"]
									})
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400" }),
										"DM-Allowed Campaign Maps (",
										allowedPlayerMaps.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: "Only maps approved by the DM are visible to players"
								})]
							}), allowedPlayerMaps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: "No additional campaign maps have been shared by the DM yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: allowedPlayerMaps.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewAllowedMap(m),
									className: "min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" }),
										m.name,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-[11px] text-slate-400",
											children: [
												m.gridCols,
												"×",
												m.gridRows
											]
										})
									]
								}, m.id))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xl:col-span-4 space-y-4",
					children: [
						userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-label": "On Deck Monsters",
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-base font-semibold text-slate-900 dark:text-slate-100",
										children: [
											"On Deck Creatures & NPCs",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400",
												children: [
													"(",
													onDeckTotal,
													")"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: "DM-only encounter staging · click map or drop immediately"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [onOpenMonsterCodex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenMonsterCodex,
										className: "min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), "Add Creature"]
									}), onOpenNpcCodex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenNpcCodex,
										className: "min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-semibold whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), "Add NPC"]
									})]
								})]
							}), onDeckMonsters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-4 px-3 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: "No creatures or NPCs staged on deck yet. Search any edition's Monster or NPC Codex to prep encounters."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-center gap-2",
									children: [onOpenMonsterCodex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenMonsterCodex,
										className: "min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), "Add Creature"]
									}), onOpenNpcCodex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenNpcCodex,
										className: "min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), "Add NPC"]
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-slate-100 dark:divide-slate-800",
								children: onDeckMonsters.map((mon) => {
									const isArmed = armedMonsterId === mon.monsterId;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "py-2.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															className: "w-2.5 h-2.5 rounded-full shrink-0",
															style: { backgroundColor: mon.color }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-semibold text-slate-900 dark:text-slate-100 truncate",
															children: mon.name
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0",
															children: ["×", mon.quantity]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 mt-0.5",
													children: [
														mon.entryKind === "npc" ? "NPC · " : "",
														mon.crOrLevel,
														" · AC ",
														mon.ac,
														" · HP ",
														mon.hpMax,
														" ·",
														" ",
														mon.size
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Decrease ${mon.name} on deck`,
														onClick: () => onUpsertOnDeckMonster(mon, -1),
														className: "w-7 h-7 inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
														children: "−"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Increase ${mon.name} on deck`,
														onClick: () => onUpsertOnDeckMonster(mon, 1),
														className: "w-7 h-7 inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
														children: "+"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Remove ${mon.name} from on deck`,
														onClick: () => onRemoveOnDeckMonster(mon.monsterId),
														className: "w-7 h-7 inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-700",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setArmedMonsterId((curr) => curr === mon.monsterId ? null : mon.monsterId),
												"aria-pressed": isArmed,
												className: `flex-1 min-h-[34px] inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${isArmed ? "border-rose-700 bg-rose-700 text-white" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "w-3.5 h-3.5" }), isArmed ? "Click Map Square..." : "Place on Grid"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onPlaceOnDeckMonster(mon, void 0, true),
												"aria-label": `Drop ${mon.name} onto map`,
												className: "min-h-[34px] inline-flex items-center justify-center gap-1 px-3 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-rose-700 text-white text-xs font-medium whitespace-nowrap transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), "Drop"]
											})]
										})]
									}, mon.monsterId);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "font-display text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap",
											children: [
												"Initiative · Round",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular",
													"data-testid": "combat-round",
													children: room.round
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500 dark:text-slate-400",
											children: [SYSTEM_SHORT_LABELS[room.system], " Turn Order"]
										})]
									}), userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: onRollInitiative,
											className: "min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-3.5 h-3.5" }), "Roll All"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: onNextTurn,
											className: "min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-3.5 h-3.5" }), "Next Turn"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-slate-100 dark:divide-slate-800",
									children: visibleTokensForList.map((tok) => {
										const isActive = activeToken?.id === tok.id;
										const isSelected = selectedTokenId === tok.id;
										const canControl = isOwnedByCurrentPlayer(tok);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `py-2.5 px-2 rounded-lg transition-colors ${isActive ? "bg-amber-50/80 dark:bg-amber-950/30" : isSelected ? "bg-slate-50 dark:bg-[#2F2A37]" : ""}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														if (!canControl) {
															showNotice("You can only select and move your own character token.");
															return;
														}
														setSelectedTokenId(tok.id);
													},
													className: "flex items-center gap-2.5 text-left min-w-0 flex-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono-tabular text-xs font-semibold w-6 text-slate-500 dark:text-slate-400",
															children: tok.initiative
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-3 h-3 rounded-full shrink-0",
															style: { backgroundColor: tok.color }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-sm font-medium text-slate-900 dark:text-slate-100 truncate",
																children: [
																	tok.name,
																	userRole === "Player" && canControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "ml-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
																		children: "· Your Character"
																	}),
																	isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "ml-1.5 text-xs font-normal text-amber-700 dark:text-amber-400",
																		children: "· Active"
																	})
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-xs font-mono-tabular text-slate-500 dark:text-slate-400",
																children: [
																	"HP ",
																	tok.hpCurrent,
																	"/",
																	tok.hpMax,
																	" · AC ",
																	tok.ac,
																	tok.conditions.length > 0 ? ` · ${tok.conditions.map((c) => c.value ? `${c.name} ${c.value}` : c.name).join(", ")}` : ""
																]
															})]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 shrink-0",
													children: [room.system === "pf2e" && canControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center gap-0.5 mr-1",
														children: [
															1,
															2,
															3
														].map((pip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Toggle action ${pip} for ${tok.name}`,
															onClick: () => onUpsertToken({
																...tok,
																actionsRemaining: tok.actionsRemaining >= pip ? pip - 1 : pip
															}),
															className: `w-4 h-4 text-[10px] rounded-xs border ${tok.actionsRemaining >= pip ? "bg-rose-700 border-rose-800 text-white" : "border-slate-300 dark:border-slate-700 text-slate-400"}`,
															children: "◆"
														}, pip))
													}), userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Damage ${tok.name} by 5`,
															onClick: () => onUpsertToken({
																...tok,
																hpCurrent: Math.max(0, tok.hpCurrent - 5)
															}),
															className: "px-1.5 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-rose-100 dark:hover:bg-rose-950",
															children: "-5"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Heal ${tok.name} by 5`,
															onClick: () => onUpsertToken({
																...tok,
																hpCurrent: Math.min(tok.hpMax, tok.hpCurrent + 5)
															}),
															className: "px-1.5 py-0.5 text-xs font-mono-tabular rounded border border-slate-200 dark:border-slate-700 hover:bg-emerald-100 dark:hover:bg-emerald-950",
															children: "+5"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Remove ${tok.name}`,
															onClick: () => onDeleteToken(tok.id),
															className: "p-1 text-slate-400 hover:text-rose-700",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})
													] })]
												})]
											})
										}, tok.id);
									})
								}),
								selectedToken && isOwnedByCurrentPlayer(selectedToken) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Selected: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedToken.name }),
										" (",
										getColumnLabel(selectedToken.x),
										selectedToken.y + 1,
										")"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap any grid square to move" })]
								}),
								userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2",
									children: showAddToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleCreateToken,
										className: "space-y-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												placeholder: "Token Name",
												required: true,
												value: newTokenName,
												onChange: (e) => setNewTokenName(e.target.value),
												className: "w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-3 gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														value: newTokenKind,
														onChange: (e) => setNewTokenKind(e.target.value),
														className: "px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "npc",
															children: "Monster/NPC"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "pc",
															children: "PC"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														"aria-label": "Token AC",
														value: newTokenAc,
														onChange: (e) => setNewTokenAc(Number(e.target.value)),
														placeholder: "AC",
														className: "px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tabular"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														"aria-label": "Token HP",
														value: newTokenHp,
														onChange: (e) => setNewTokenHp(Number(e.target.value)),
														placeholder: "HP",
														className: "px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tabular"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-end gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowAddToken(false),
													className: "px-2.5 py-1 text-xs text-slate-500",
													children: "Cancel"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													className: "px-3 py-1 rounded bg-rose-700 text-white text-xs font-medium",
													children: "Spawn"
												})]
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowAddToken(true),
										className: "w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Add Token to Encounter"]
									})
								})
							]
						}),
						userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" }), "Connected Players"]
										}), activeCampaign && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-slate-500 dark:text-slate-400 truncate",
											children: [
												activeCampaign.name,
												" · Room ",
												room.roomId
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono-tabular font-medium text-emerald-700 dark:text-emerald-400 shrink-0",
										children: [
											connectedPlayersCount,
											" ",
											connectedPlayersCount === 1 ? "player" : "players",
											" ·",
											" ",
											room.connectedUsers.length,
											" online"
										]
									})]
								}),
								room.connectedUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: "Connecting to campaign room..."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs",
									children: room.connectedUsers.map((u) => {
										const matchedRosterPlayer = activeCampaign?.players.find((pl) => u.characterId && pl.characterId === u.characterId || pl.playerName.toLowerCase() === u.name.toLowerCase());
										const matchedToken = room.tokens.find((t) => u.characterId && (t.characterId === u.characterId || t.id === `tok-${u.characterId}`) || t.ownerName && t.ownerName.toLowerCase() === u.name.toLowerCase());
										const charLabel = u.role === "Player" ? matchedRosterPlayer?.characterName || matchedToken?.name : void 0;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "py-2 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-2.5 h-2.5 rounded-full shrink-0",
													style: { backgroundColor: u.color || "#10b981" }
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "min-w-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-medium text-slate-900 dark:text-slate-100 truncate",
														children: [u.name, charLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-normal text-slate-500 dark:text-slate-400",
															children: [
																" ",
																"· ",
																charLabel
															]
														}) : null]
													})
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-[11px] font-medium shrink-0 ${u.role === "GM" ? "text-rose-700 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"}`,
												children: [u.role === "GM" ? "DM" : "Player", " · Online"]
											})]
										}, u.id);
									})
								}),
								connectedPlayersCount === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800",
									children: "No players connected to this campaign room yet. Players who open the shareable join link appear here automatically."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-slate-500" }), "Live Table Log"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500",
									children: "WebSocket Sync"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto",
								children: room.rollLog.map((evt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-2 flex items-start justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-medium text-slate-900 dark:text-slate-100",
											children: [
												evt.actorName,
												" · ",
												evt.label
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-slate-500 dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular",
													children: evt.formula
												}),
												evt.rolls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-slate-400 dark:text-slate-500",
													children: [
														" ",
														"[",
														evt.rolls.join(", "),
														"]"
													]
												}),
												evt.outcome ? ` · ${evt.outcome}` : ""
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-sm font-semibold text-rose-700 dark:text-rose-400 shrink-0",
										children: evt.total
									})]
								}, evt.id))
							})]
						})
					]
				})]
			}),
			previewAllowedMap && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `Campaign Map Preview: ${previewAllowedMap.name}`,
				className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1A1820] p-0 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-emerald-700 dark:text-emerald-400",
								children: [
									"Shared Campaign Map ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular",
										children: [
											previewAllowedMap.gridCols,
											"×",
											previewAllowedMap.gridRows,
											" (",
											previewAllowedMap.gridCols * 5,
											"×",
											previewAllowedMap.gridRows * 5,
											" ft)"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
								children: previewAllowedMap.name
							}),
							previewAllowedMap.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
								children: previewAllowedMap.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close map preview",
							onClick: () => setPreviewAllowedMap(null),
							className: "w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AllowedMapPreviewCanvas, {
						map: previewAllowedMap,
						isDarkMode
					})]
				})
			})
		]
	});
};
// src/components/CreateCampaignModal.tsx
var EDITION_OPTIONS$2 = [
	"5e-2014",
	"5e-2024",
	"pf1e",
	"pf2e"
];
var CreateCampaignModal = ({ defaultSystem, defaultDmName, userRole, onChangeUserRole, onClose, onCreate }) => {
	const [campaignType, setCampaignType] = (0, import_react.useState)("module");
	const [system, setSystem] = (0, import_react.useState)(defaultSystem);
	const [status, setStatus] = (0, import_react.useState)("Active");
	const [dmName, setDmName] = (0, import_react.useState)(defaultDmName || "Dungeon Master");
	const [tableRole, setTableRole] = (0, import_react.useState)(userRole);
	const [name, setName] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [moduleQuery, setModuleQuery] = (0, import_react.useState)("");
	const [compatibility, setCompatibility] = (0, import_react.useState)("all");
	const [selectedModule, setSelectedModule] = (0, import_react.useState)(null);
	const [moduleNotice, setModuleNotice] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const counts = (0, import_react.useMemo)(() => getCompatibleModuleCounts(CAMPAIGN_MODULES, system), [system]);
	const matchingModules = (0, import_react.useMemo)(() => searchCampaignModules(CAMPAIGN_MODULES, {
		system,
		query: moduleQuery,
		compatibility
	}), [
		system,
		moduleQuery,
		compatibility
	]);
	function handleChangeSystem(nextSystem) {
		setSystem(nextSystem);
		setError("");
		if (selectedModule && !isModuleCompatibleWithSystem(selectedModule, nextSystem)) {
			const prevTitle = selectedModule.title;
			setSelectedModule(null);
			setModuleNotice(`"${prevTitle}" is not available for ${SYSTEM_LABELS[nextSystem]} — select a compatible module below.`);
			if (name === prevTitle) {
				setName("");
				setDescription("");
			}
		} else setModuleNotice("");
	}
	function handleSelectModule(mod) {
		setSelectedModule(mod);
		setModuleNotice("");
		setError("");
		setName(mod.title);
		setDescription(`Module: ${mod.title} (${mod.publisher} · ${mod.setting} · ${mod.levelRange}). ${mod.summary}`);
	}
	function handleChangeCampaignType(nextType) {
		setCampaignType(nextType);
		setError("");
		setModuleNotice("");
		if (nextType === "homebrew" && selectedModule) {
			if (name === selectedModule.title) {
				setName("");
				setDescription("");
			}
			setSelectedModule(null);
		}
	}
	async function handleSubmit(e) {
		e.preventDefault();
		if (campaignType === "module" && !selectedModule) {
			setError("Select a compatible campaign module above, or switch to Homebrew Campaign.");
			return;
		}
		if (!name.trim()) {
			setError("Campaign title is required.");
			return;
		}
		setError("");
		setSubmitting(true);
		try {
			onChangeUserRole(tableRole);
			if (!await onCreate({
				name: name.trim(),
				system,
				dmName: dmName.trim() || "Dungeon Master",
				tableRole,
				description: description.trim(),
				status,
				campaignType,
				...campaignType === "module" && selectedModule ? {
					moduleId: selectedModule.id,
					moduleTitle: selectedModule.title,
					modulePublisher: selectedModule.publisher,
					moduleLevelRange: selectedModule.levelRange,
					moduleSupportedSystems: selectedModule.supportedSystems
				} : {}
			})) setError("Could not create campaign. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Create New Campaign",
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1A1820] p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 pb-safe space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100",
					children: "Create Campaign"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
					children: "Choose an official or cross-edition campaign module, or build a custom homebrew campaign."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close create campaign modal",
					onClick: onClose,
					className: "w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-slate-600 dark:text-slate-400",
							children: "Campaign Source"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "radiogroup",
							"aria-label": "Campaign Source",
							className: "grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "radio",
								"aria-checked": campaignType === "module",
								onClick: () => handleChangeCampaignType("module"),
								className: `min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${campaignType === "module" ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Published Module" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "radio",
								"aria-checked": campaignType === "homebrew",
								onClick: () => handleChangeCampaignType("homebrew"),
								className: `min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${campaignType === "homebrew" ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Homebrew Campaign" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-600 dark:text-slate-400",
								children: "Rules Edition"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Rules Edition",
								value: system,
								onChange: (e) => handleChangeSystem(e.target.value),
								className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100",
								children: EDITION_OPTIONS$2.map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sys,
									children: SYSTEM_LABELS[sys]
								}, sys))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-600 dark:text-slate-400",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "Campaign Status",
								value: status,
								onChange: (e) => setStatus(e.target.value),
								className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Active",
										children: "Active"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Preparing",
										children: "Preparing"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Paused",
										children: "Paused"
									})
								]
							})]
						})]
					}),
					campaignType === "module" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Campaign Module Search",
						className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-3.5 sm:p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Compatible Modules for ", SYSTEM_LABELS[system]] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										counts.total,
										" compatible (",
										counts.exclusive,
										" exclusive ·",
										" ",
										counts.crossEdition,
										" cross-edition)"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										"aria-label": "Search Campaign Modules",
										value: moduleQuery,
										onChange: (e) => setModuleQuery(e.target.value),
										placeholder: `Search ${SYSTEM_SHORT_LABELS[system]} & cross-edition modules by title, setting, or theme...`,
										className: "w-full min-h-[42px] pl-9 pr-9 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
									}),
									moduleQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Clear module search",
										onClick: () => setModuleQuery(""),
										className: "w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 absolute right-1.5 top-1/2 -translate-y-1/2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									["all", `All Compatible (${counts.total})`],
									["exclusive", `${SYSTEM_SHORT_LABELS[system]} Only (${counts.exclusive})`],
									["cross-edition", `Cross-Edition (${counts.crossEdition})`]
								].map(([key, label]) => {
									const active = compatibility === key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => setCompatibility(key),
										className: `min-h-[34px] sm:min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${active ? "bg-rose-700 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
										children: label
									}, key);
								})
							}),
							moduleNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								className: "text-xs font-medium text-amber-800 dark:text-amber-300",
								children: moduleNotice
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-h-56 sm:max-h-64 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800",
								children: matchingModules.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 text-center space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											"No ",
											SYSTEM_LABELS[system],
											"-compatible modules match “",
											moduleQuery,
											"”. Modules exclusive to other editions are automatically hidden."
										]
									}), moduleQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setModuleQuery(""),
										className: "text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline",
										children: "Reset search"
									})]
								}) : matchingModules.map((mod) => {
									const isSelected = selectedModule?.id === mod.id;
									const cross = isCrossEditionModule(mod);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": isSelected,
										onClick: () => handleSelectModule(mod),
										className: `w-full text-left px-3 py-2.5 transition-colors flex items-start justify-between gap-2.5 ${isSelected ? "bg-rose-50/80 dark:bg-rose-950/40" : "hover:bg-slate-50 dark:hover:bg-slate-800/60"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-sm font-semibold ${isSelected ? "text-rose-900 dark:text-rose-200" : "text-slate-900 dark:text-slate-100"}`,
														children: mod.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400",
														children: mod.levelRange
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mod.publisher }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mod.setting }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														cross ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3 h-3 shrink-0" }),
																"Cross-Edition:",
																" ",
																mod.supportedSystems.map((s) => SYSTEM_SHORT_LABELS[s]).join(" / ")
															]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-medium text-rose-700 dark:text-rose-400",
															children: [
																SYSTEM_SHORT_LABELS[mod.supportedSystems[0]],
																" ",
																"Only"
															]
														}),
														mod.books && mod.books.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-slate-700 dark:text-slate-300",
															children: [
																mod.books.length,
																" ",
																mod.books.length === 1 ? "book" : "books"
															]
														})] }),
														mod.mapFolios && mod.mapFolios.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-sky-700 dark:text-sky-400",
															children: [
																mod.mapFolios.reduce((sum, f) => sum + f.maps.length, 0),
																" ",
																"folio",
																" ",
																mod.mapFolios.reduce((sum, f) => sum + f.maps.length, 0) === 1 ? "map" : "maps"
															]
														})] })
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-600 dark:text-slate-300 line-clamp-2",
													children: mod.summary
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `mt-0.5 w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 border ${isSelected ? "bg-rose-700 border-rose-700 text-white" : "border-slate-300 dark:border-slate-700 text-transparent"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
										})]
									}, mod.id);
								})
							}),
							selectedModule && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate",
											children: [
												"Selected module: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedModule.title }),
												" (",
												selectedModule.levelRange,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedModule(null),
											className: "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline shrink-0",
											children: "Clear"
										})]
									}),
									selectedModule.books && selectedModule.books.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",
											children: [
												"Included Campaign Books (",
												selectedModule.books.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
											className: "space-y-1 text-xs text-slate-700 dark:text-slate-300 max-h-32 overflow-y-auto pr-1",
											children: selectedModule.books.map((bk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-baseline justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "truncate",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular text-slate-400 mr-1.5",
														children: [bk.volumeNumber, "."]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium",
														children: bk.title
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 shrink-0",
													children: bk.levelRange
												})]
											}, bk.volumeNumber))
										})]
									}),
									selectedModule.mapFolios && selectedModule.mapFolios.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Associated Map Folios (Auto-Added to Campaign Maps)" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1 text-xs text-slate-700 dark:text-slate-300",
											children: selectedModule.mapFolios.map((folio) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-medium text-slate-900 dark:text-slate-100",
													children: [
														folio.title,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400",
															children: [
																"(",
																folio.maps.length,
																" ",
																folio.maps.length === 1 ? "map" : "maps",
																")"
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 dark:text-slate-400",
													children: folio.maps.map((m) => m.name).join(" · ")
												})]
											}, folio.id))
										})]
									})
								]
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-xs font-medium text-rose-700 dark:text-rose-400",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-slate-600 dark:text-slate-400",
							children: "Campaign Title"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: campaignType === "module" ? "Auto-filled when you pick a module (or customize)..." : "e.g. Crown of the Obsidian Spire",
							className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"data-testid": "create-campaign-profile-role",
						className: "rounded-xl border border-[#363140] bg-[#1A1820] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#111014] border-b border-[#363140] px-3.5 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xs sm:text-sm font-bold text-[#E8B95C]",
								children: "Profile & Table Role"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#A99E8D] mt-0.5",
								children: "Configure your Dungeon Master display name and default tabletop visibility role for this campaign."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-[#D4C8B4]",
									children: "Dungeon Master Display Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									"aria-label": "Dungeon Master Display Name",
									value: dmName,
									onChange: (e) => setDmName(e.target.value),
									className: "mt-1 w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#363140] bg-[#242129] text-sm text-[#F1E8D8]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-[#242129] border border-[#363140] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs sm:text-sm font-semibold text-[#F1E8D8]",
									children: "Default Table Role"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-[#A99E8D]",
									children: "Controls Fog of War & GM visibility on the tactical battlemap."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "radiogroup",
									"aria-label": "Default Table Role",
									className: "flex items-center gap-1 p-1 rounded-lg bg-[#111014] border border-[#363140] shrink-0",
									children: ["GM", "Player"].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "radio",
										"aria-checked": tableRole === r,
										onClick: () => {
											setTableRole(r);
											onChangeUserRole(r);
										},
										className: `min-h-[36px] px-3.5 py-1 rounded-md text-xs font-semibold transition-colors ${tableRole === r ? "bg-[#D99A32] text-[#111014]" : "text-[#A99E8D] hover:text-[#F1E8D8]"}`,
										children: r
									}, r))
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-slate-600 dark:text-slate-400",
							children: "Campaign Premise & Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: description,
							onChange: (e) => setDescription(e.target.value),
							placeholder: "Setting overview, starting town, house rules, or session schedule...",
							className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: submitting,
							className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 disabled:opacity-50",
							children: submitting ? "Creating..." : "Create & Generate Join Link"
						})]
					})
				]
			})]
		})
	});
};
// src/components/DmCharacterInspectorModal.tsx
var CONDITION_PRESETS = [
	{
		name: "Blinded",
		effectHint: "Fails sight checks; attacks disadvantaged"
	},
	{
		name: "Charmed",
		effectHint: "Cannot attack charmer"
	},
	{
		name: "Deafened",
		effectHint: "Cannot hear"
	},
	{
		name: "Exhaustion",
		valued: true,
		defaultValue: 1,
		effectHint: "-2 d20 & -5 ft speed per level (5.5e)"
	},
	{
		name: "Frightened",
		valued: true,
		defaultValue: 1,
		effectHint: "-1 to d20 & AC per value (PF2e) / fear"
	},
	{
		name: "Grappled",
		effectHint: "Speed becomes 0"
	},
	{
		name: "Invisible",
		effectHint: "Unseen; advantage on attacks"
	},
	{
		name: "Paralyzed",
		effectHint: "Incapacitated; auto-crit within 5 ft"
	},
	{
		name: "Poisoned",
		effectHint: "Disadvantage on attacks & checks"
	},
	{
		name: "Prone",
		effectHint: "Attack penalty; melee advantage"
	},
	{
		name: "Restrained",
		effectHint: "Speed 0; attack & DEX save penalty"
	},
	{
		name: "Stunned",
		valued: true,
		defaultValue: 1,
		effectHint: "Incapacitated / loses actions"
	},
	{
		name: "Off-Guard",
		effectHint: "-2 AC penalty (PF2e / PF1e)"
	},
	{
		name: "Clumsy",
		valued: true,
		defaultValue: 1,
		effectHint: "-1 AC & DEX checks per value (PF2e)"
	},
	{
		name: "Enfeebled",
		valued: true,
		defaultValue: 1,
		effectHint: "-1 STR & melee attacks per value (PF2e)"
	},
	{
		name: "Sickened",
		valued: true,
		defaultValue: 1,
		effectHint: "-1 per value (PF2e) / -2 (PF1e)"
	},
	{
		name: "Shaken",
		effectHint: "-2 d20 & attack (PF1e)"
	},
	{
		name: "Fatigued",
		effectHint: "-1 STR & DEX (PF1e)"
	},
	{
		name: "Hasted",
		effectHint: "+2 AC tactical buff"
	},
	{
		name: "Shield of Faith",
		effectHint: "+2 AC spell buff"
	},
	{
		name: "Cover (Half)",
		effectHint: "+2 AC cover bonus"
	},
	{
		name: "Cover (3/4)",
		effectHint: "+5 AC cover bonus"
	},
	{
		name: "Slowed",
		effectHint: "-2 AC penalty (5e)"
	},
	{
		name: "AC Bonus",
		valued: true,
		defaultValue: 1,
		effectHint: "+N custom AC modifier"
	},
	{
		name: "AC Penalty",
		valued: true,
		defaultValue: 1,
		effectHint: "-N custom AC modifier"
	}
];
var QUICK_ITEMS = [
	{
		name: "Potion of Healing",
		category: "gear",
		costGp: 50,
		summary: "Drink as an action/bonus action to restore 2d4+2 HP."
	},
	{
		name: "Potion of Greater Healing",
		category: "gear",
		costGp: 150,
		summary: "Restores 4d4+4 HP when consumed."
	},
	{
		name: "Cloak of Protection",
		category: "gear",
		costGp: 500,
		summary: "Grants +1 bonus to AC and all saving throws while attuned."
	},
	{
		name: "+1 Longsword",
		category: "weapon",
		costGp: 350,
		summary: "Magic martial blade (+1 to attack & damage rolls, Versatile 1d10).",
		damageDice: "1d8",
		damageType: "slashing",
		magicBonus: 1
	},
	{
		name: "+1 Shield",
		category: "shield",
		costGp: 400,
		summary: "Reinforced enchanted shield (+3 total AC bonus when equipped)."
	},
	{
		name: "Bag of Holding",
		category: "gear",
		costGp: 400,
		summary: "Extradimensional satchel holding up to 500 lbs of gear."
	}
];
var ABILITY_ORDER = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
];
var DmCharacterInspectorModal = ({ character, playerName, initialTab = "sheet", onClose, onUpdateCharacter }) => {
	const [tab, setTab] = (0, import_react.useState)(initialTab);
	const [statusNotice, setStatusNotice] = (0, import_react.useState)("");
	const [customCondName, setCustomCondName] = (0, import_react.useState)("");
	const [customCondValue, setCustomCondValue] = (0, import_react.useState)("");
	const [itemName, setItemName] = (0, import_react.useState)("");
	const [itemCategory, setItemCategory] = (0, import_react.useState)("gear");
	const [itemQty, setItemQty] = (0, import_react.useState)(1);
	const [itemCostGp, setItemCostGp] = (0, import_react.useState)(10);
	const [itemSummary, setItemSummary] = (0, import_react.useState)("");
	const [weaponDice, setWeaponDice] = (0, import_react.useState)("1d8");
	const [weaponDmgType, setWeaponDmgType] = (0, import_react.useState)("slashing");
	const [weaponMagicBonus, setWeaponMagicBonus] = (0, import_react.useState)(0);
	const [goldDelta, setGoldDelta] = (0, import_react.useState)(25);
	const ac = calculateArmorClass(character);
	function notify(msg) {
		setStatusNotice(msg);
		window.setTimeout(() => {
			setStatusNotice((prev) => prev === msg ? "" : prev);
		}, 3200);
	}
	function applyUpdate(next, message) {
		onUpdateCharacter(next);
		notify(message);
	}
	function handleAdjustHp(delta) {
		const nextCurrent = Math.max(0, Math.min(character.hp.max, character.hp.current + delta));
		applyUpdate({
			...character,
			hp: {
				...character.hp,
				current: nextCurrent
			}
		}, `Updated ${character.name}'s HP to ${nextCurrent}/${character.hp.max} (synced live).`);
	}
	function handleAddCondition(name, value) {
		const clean = name.trim();
		if (!clean) return;
		const existingIdx = character.conditions.findIndex((c) => c.name.toLowerCase() === clean.toLowerCase());
		let nextConditions;
		if (existingIdx >= 0) nextConditions = character.conditions.map((c, idx) => idx === existingIdx ? {
			...c,
			value: value !== void 0 ? value : c.value !== void 0 ? c.value + 1 : void 0
		} : c);
		else nextConditions = [...character.conditions, value !== void 0 ? {
			name: clean,
			value
		} : { name: clean }];
		applyUpdate({
			...character,
			conditions: nextConditions
		}, `Applied "${clean}${value ? ` ${value}` : ""}" to ${character.name} in real time.`);
	}
	function handleStepConditionValue(name, delta) {
		const nextConditions = character.conditions.map((c) => {
			if (c.name !== name) return c;
			const nextVal = (c.value ?? 1) + delta;
			if (nextVal <= 0) return null;
			return {
				...c,
				value: nextVal
			};
		}).filter((c) => c !== null);
		applyUpdate({
			...character,
			conditions: nextConditions
		}, `Updated condition "${name}" on ${character.name} (synced live).`);
	}
	function handleRemoveCondition(name) {
		const nextConditions = character.conditions.filter((c) => c.name !== name);
		applyUpdate({
			...character,
			conditions: nextConditions
		}, `Removed "${name}" from ${character.name} in real time.`);
	}
	function grantItemToCharacter(payload) {
		const newInv = {
			id: `inv-dm-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
			name: payload.name.trim(),
			category: payload.category,
			costGp: Math.max(0, payload.costGp),
			quantity: Math.max(1, payload.quantity),
			equipped: false,
			summary: payload.summary.trim() || "Granted by Dungeon Master"
		};
		let nextWeapons = character.weapons;
		if (payload.category === "weapon") {
			const newWeapon = {
				id: `wpn-dm-${Date.now()}-${Math.random().toString(36).slice(2, 4)}`,
				name: payload.name.trim(),
				ability: "str",
				damageDice: payload.damageDice?.trim() || "1d8",
				damageType: payload.damageType?.trim() || "slashing",
				magicBonus: payload.magicBonus || void 0,
				proficiencyRank: "trained"
			};
			nextWeapons = [...character.weapons, newWeapon];
		}
		applyUpdate({
			...character,
			inventory: [...character.inventory ?? [], newInv],
			weapons: nextWeapons
		}, `Added "${newInv.name}" to ${character.name}'s inventory (synced live).`);
	}
	function handleAddCustomItem(e) {
		e.preventDefault();
		if (!itemName.trim()) return;
		grantItemToCharacter({
			name: itemName,
			category: itemCategory,
			quantity: itemQty,
			costGp: itemCostGp,
			summary: itemSummary,
			damageDice: weaponDice,
			damageType: weaponDmgType,
			magicBonus: weaponMagicBonus
		});
		setItemName("");
		setItemSummary("");
		setItemQty(1);
		setWeaponMagicBonus(0);
	}
	function handleRemoveInventoryItem(itemId) {
		applyUpdate({
			...character,
			inventory: (character.inventory ?? []).filter((i) => i.id !== itemId)
		}, `Removed item from ${character.name}'s inventory.`);
	}
	function handleGrantGold(delta) {
		const nextGp = Math.max(0, (character.goldPieces ?? 0) + delta);
		applyUpdate({
			...character,
			goldPieces: nextGp
		}, `Updated ${character.name}'s gold to ${nextGp} gp (synced live).`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `DM Inspector for ${character.name}`,
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-rose-700 dark:text-rose-400",
									children: SYSTEM_SHORT_LABELS[character.system]
								}),
								" · ",
								"Level ",
								character.level,
								" ",
								character.ancestry,
								" ",
								character.className,
								playerName ? ` · Player: ${playerName}` : ""
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5",
							children: character.name
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close character inspector",
						onClick: onClose,
						className: "w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1A1820] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-4 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4 text-slate-500" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500 dark:text-slate-400",
									children: "AC"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100",
									children: ac.standard
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-rose-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500 dark:text-slate-400",
									children: "HP"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-base font-bold text-slate-900 dark:text-slate-100",
									children: [
										character.hp.current,
										"/",
										character.hp.max
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1 ml-1",
									children: [
										-5,
										-1,
										1,
										5
									].map((delta) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleAdjustHp(delta),
										className: "min-h-[30px] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800",
										children: delta > 0 ? `+${delta}` : delta
									}, delta))
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Character Inspector Tabs",
						className: "grid grid-cols-3 sm:flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 shrink-0",
						children: [
							[
								"sheet",
								"Full Sheet",
								ScrollText
							],
							[
								"conditions",
								`Conditions (${character.conditions.length})`,
								Sparkles
							],
							[
								"items",
								"Add Items",
								PackagePlus
							]
						].map(([id, label, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === id,
							onClick: () => setTab(id),
							className: `min-h-[38px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${tab === id ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
						}, id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 sm:p-5 pb-safe space-y-5",
					children: [
						statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "status",
							className: "px-3.5 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-200",
							children: statusNotice
						}),
						tab === "sheet" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-3 gap-3 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-slate-500 dark:text-slate-400",
													children: "Armor Class"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-mono-tabular text-xl font-bold text-slate-900 dark:text-slate-100",
													children: [ac.standard, ac.touch !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-normal text-slate-500 ml-2",
														children: [
															"Touch ",
															ac.touch,
															" · FF ",
															ac.flatFooted
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 dark:text-slate-400",
													children: ac.breakdown
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-slate-500 dark:text-slate-400",
													children: "Speed · Ruleset · Gold"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-mono-tabular text-base font-semibold text-slate-900 dark:text-slate-100",
													children: [
														character.speed,
														" ft · ",
														character.goldPieces ?? 0,
														" gp"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 dark:text-slate-400",
													children: SYSTEM_LABELS[character.system]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-500 dark:text-slate-400",
													children: "Active Conditions"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setTab("conditions"),
													className: "text-rose-700 dark:text-rose-400 font-medium hover:underline",
													children: "Edit"
												})]
											}), character.conditions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-slate-500 dark:text-slate-400 pt-1",
												children: "None active"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5 pt-1",
												children: character.conditions.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-medium text-amber-800 dark:text-amber-300",
													children: [c.name, c.value ? ` ${c.value}` : ""]
												}, c.name))
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 sm:grid-cols-6 gap-2",
									children: ABILITY_ORDER.map((ab) => {
										const score = character.abilities[ab];
										const mod = getAbilityMod(score);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 text-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400",
													children: ab
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular text-lg font-bold text-slate-900 dark:text-slate-100",
													children: formatSigned(mod)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono-tabular text-xs text-slate-500 dark:text-slate-400",
													children: score
												})
											]
										}, ab);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
											children: "Saving Throws"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs",
											children: character.saves.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-1.5 flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-700 dark:text-slate-300",
													children: [
														s.name,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-slate-400",
															children: [
																"(",
																s.rank,
																")"
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-semibold text-slate-900 dark:text-slate-100",
													children: formatSigned(calculateSaveBonus(character, s))
												})]
											}, s.id))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
											children: "Skills"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-56 overflow-y-auto pr-1",
											children: character.skills.map((sk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-1.5 flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-700 dark:text-slate-300",
													children: [
														sk.name,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-slate-400",
															children: [
																"(",
																sk.rank,
																")"
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-semibold text-slate-900 dark:text-slate-100",
													children: formatSigned(calculateSkillBonus(character, sk))
												})]
											}, sk.id))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5 text-slate-400" }),
												"Attacks & Weapons (",
												character.weapons.length,
												")"
											]
										}), character.weapons.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500",
											children: "No weapons equipped."
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs",
											children: character.weapons.map((w) => {
												const calc = calculateWeaponAttack(character, w);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "py-1.5 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-medium text-slate-900 dark:text-slate-100 truncate",
															children: w.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-slate-500 font-mono-tabular text-[11px]",
															children: calc.damageFormula
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular font-semibold text-rose-700 dark:text-rose-400 shrink-0",
														children: formatSigned(calc.primaryBonus)
													})]
												}, w.id);
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backpack, { className: "w-3.5 h-3.5 text-slate-400" }),
													"Inventory (",
													(character.inventory ?? []).length,
													")"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setTab("items"),
												className: "text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline",
												children: "+ Give Item"
											})]
										}), (character.inventory ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500",
											children: "No items in pack."
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-48 overflow-y-auto pr-1",
											children: (character.inventory ?? []).map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-1.5 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-medium text-slate-900 dark:text-slate-100 truncate",
														children: [
															inv.name,
															" ×",
															inv.quantity
														]
													}), inv.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] text-slate-500 truncate",
														children: inv.summary
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Remove ${inv.name}`,
													onClick: () => handleRemoveInventoryItem(inv.id),
													className: "p-1 text-slate-400 hover:text-rose-700 shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
												})]
											}, inv.id))
										})]
									})]
								}),
								character.spells.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: [
											"Spells (",
											character.spells.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs",
										children: character.spells.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 rounded border border-slate-100 dark:border-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-medium text-slate-900 dark:text-slate-100",
												children: [
													sp.name,
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-normal text-slate-500",
														children: [
															"· ",
															sp.baseLevel === 0 ? "Cantrip" : `Lvl ${sp.baseLevel}`,
															" ·",
															" ",
															sp.school
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5",
												children: sp.description
											})]
										}, sp.id))
									})]
								}),
								character.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: "Character Notes"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400 whitespace-pre-line",
										children: character.notes
									})]
								})
							]
						}),
						tab === "conditions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
											children: "Active Condition Modifiers"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500 dark:text-slate-400",
											children: "Changes broadcast in real time to the player's sheet and combat token."
										})] }), character.conditions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => applyUpdate({
												...character,
												conditions: []
											}, `Cleared all conditions on ${character.name} in real time.`),
											className: "text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap",
											children: "Clear All"
										})]
									}), character.conditions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											"No active condition modifiers on ",
											character.name,
											"."
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-slate-100 dark:divide-slate-800",
										children: character.conditions.map((cond) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-2 flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "min-w-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm font-medium text-slate-900 dark:text-slate-100",
													children: [cond.name, cond.value !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular ml-1.5 text-rose-700 dark:text-rose-400",
														children: cond.value
													})]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Decrease ${cond.name} value`,
														onClick: () => handleStepConditionValue(cond.name, -1),
														className: "min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
														children: "-"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": `Increase ${cond.name} value`,
														onClick: () => handleStepConditionValue(cond.name, 1),
														className: "min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
														children: "+"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleRemoveCondition(cond.name),
														className: "min-h-[34px] px-2.5 py-1 rounded border border-rose-200 dark:border-rose-900 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50",
														children: "Remove"
													})
												]
											})]
										}, cond.name))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: "Add Condition or Tactical Modifier"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
										children: CONDITION_PRESETS.map((preset) => {
											const isActive = character.conditions.some((c) => c.name.toLowerCase() === preset.name.toLowerCase());
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => isActive && !preset.valued ? handleRemoveCondition(preset.name) : handleAddCondition(preset.name, preset.defaultValue),
												className: `min-h-[46px] p-2.5 rounded-lg border text-left transition-colors ${isActive ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/40 dark:border-rose-500" : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: preset.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-medium text-rose-700 dark:text-rose-400",
														children: isActive ? preset.valued ? "+1" : "Active" : "+ Add"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
													children: preset.effectHint
												})]
											}, preset.name);
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										if (!customCondName.trim()) return;
										const parsed = customCondValue.trim() ? Number(customCondValue) : void 0;
										handleAddCondition(customCondName, Number.isFinite(parsed) ? parsed : void 0);
										setCustomCondName("");
										setCustomCondValue("");
									},
									className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex-1 block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Custom Condition or Effect Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: customCondName,
												onChange: (e) => setCustomCondName(e.target.value),
												placeholder: "e.g. Hexed, Bane (-1d4), Blessed, Burning",
												className: "mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "w-full sm:w-28 block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Value (optional)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1,
												max: 10,
												value: customCondValue,
												onChange: (e) => setCustomCondValue(e.target.value),
												placeholder: "e.g. 2",
												className: "mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											className: "min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Apply"]
										})
									]
								})
							]
						}),
						tab === "items" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold text-slate-900 dark:text-slate-100",
										children: "Party Treasury / Gold Pieces"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											"Current balance:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-tabular text-slate-900 dark:text-slate-100",
												children: [character.goldPieces ?? 0, " gp"]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: goldDelta,
											onChange: (e) => setGoldDelta(Number(e.target.value) || 0),
											"aria-label": "Gold amount",
											className: "w-24 min-h-[38px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleGrantGold(Math.abs(goldDelta)),
											className: "min-h-[38px] px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium whitespace-nowrap",
											children: "+ Give gp"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: "Quick Loot Drops (1-Tap Grant)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
										children: QUICK_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => grantItemToCharacter({
												name: item.name,
												category: item.category,
												quantity: 1,
												costGp: item.costGp,
												summary: item.summary,
												damageDice: item.damageDice,
												damageType: item.damageType,
												magicBonus: item.magicBonus
											}),
											className: "min-h-[54px] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-rose-600 dark:hover:border-rose-500 text-left transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: item.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-rose-700 dark:text-rose-400 shrink-0",
													children: "+ Give"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5",
												children: item.summary
											})]
										}, item.name))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleAddCustomItem,
									className: "rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
											children: ["Add Custom Item to ", character.name]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-slate-600 dark:text-slate-400",
													children: "Item Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													value: itemName,
													onChange: (e) => setItemName(e.target.value),
													placeholder: "e.g. Sunblade, Ring of Evasion, Key to Vault 4",
													className: "mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-slate-600 dark:text-slate-400",
													children: "Category"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: itemCategory,
													onChange: (e) => setItemCategory(e.target.value),
													className: "mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "gear",
															children: "Gear / Magic Item / Consumable"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "weapon",
															children: "Weapon (adds to Attacks & Inventory)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "armor",
															children: "Armor"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "shield",
															children: "Shield"
														})
													]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-medium text-slate-600 dark:text-slate-400",
														children: "Quantity"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 1,
														value: itemQty,
														onChange: (e) => setItemQty(Number(e.target.value) || 1),
														className: "mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-medium text-slate-600 dark:text-slate-400",
														children: "Value (gp)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														value: itemCostGp,
														onChange: (e) => setItemCostGp(Number(e.target.value) || 0),
														className: "mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
													})]
												}),
												itemCategory === "weapon" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-medium text-slate-600 dark:text-slate-400",
														children: "Damage Dice"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: weaponDice,
														onChange: (e) => setWeaponDice(e.target.value),
														placeholder: "1d8",
														className: "mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-medium text-slate-600 dark:text-slate-400",
														children: "Magic Bonus (+)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														max: 5,
														value: weaponMagicBonus,
														onChange: (e) => setWeaponMagicBonus(Number(e.target.value) || 0),
														className: "mt-1 w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-tabular text-xs"
													})]
												})] })
											]
										}),
										itemCategory === "weapon" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Damage Type"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: weaponDmgType,
												onChange: (e) => setWeaponDmgType(e.target.value),
												placeholder: "slashing, radiant, piercing...",
												className: "mt-1 w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Properties & Description"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												rows: 2,
												value: itemSummary,
												onChange: (e) => setItemSummary(e.target.value),
												placeholder: "Item effects, charges, attunement rules, or lore...",
												className: "mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex justify-end",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												className: "min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, { className: "w-4 h-4" }), "Add Item to Character"]
											})
										})
									]
								})
							]
						})
					]
				})
			]
		})
	});
};
// src/components/DmPartySummarySection.tsx
var DmPartySummarySection = ({ activeCampaign, characters, placedTokens = [], connectedUsers = [], onInspectCharacter, onQuickRemoveCondition, onPlaceCharacterOnMap, onAssignCharacterToCampaign }) => {
	const [assignCharId, setAssignCharId] = (0, import_react.useState)("");
	const [assigning, setAssigning] = (0, import_react.useState)(false);
	const partyRows = (0, import_react.useMemo)(() => {
		if (!activeCampaign) return [];
		return activeCampaign.players.map((pl, idx) => {
			const char = characters.find((c) => c.id === pl.characterId || pl.characterName && c.name.toLowerCase() === pl.characterName.toLowerCase());
			if (!char) return null;
			const isOnline = connectedUsers.some((u) => u.characterId && u.characterId === char.id || u.name.toLowerCase() === pl.playerName.toLowerCase());
			return {
				rowKey: `${activeCampaign.id}:${pl.id || idx}:${char.id}`,
				character: char,
				playerName: pl.playerName,
				isOnline
			};
		}).filter((row) => row !== null);
	}, [
		activeCampaign,
		characters,
		connectedUsers
	]);
	const otherCharacters = (0, import_react.useMemo)(() => {
		if (!activeCampaign) return [];
		const inCampaignIds = new Set(activeCampaign.players.map((p) => p.characterId).filter(Boolean));
		return characters.filter((c) => !inCampaignIds.has(c.id));
	}, [activeCampaign, characters]);
	async function handleAssignSubmit(e) {
		e.preventDefault();
		if (!activeCampaign || !assignCharId || !onAssignCharacterToCampaign) return;
		setAssigning(true);
		try {
			await onAssignCharacterToCampaign(activeCampaign.id, assignCharId);
			setAssignCharId("");
		} finally {
			setAssigning(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "DM Party Character Summary",
		className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-rose-700 dark:text-rose-400" }), activeCampaign ? `${activeCampaign.name} — Party Summary (${partyRows.length})` : "Party Character Summary"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 dark:text-slate-400",
				children: "Live overview of every character placed in this campaign: name, Armor Class (AC), live connection status, and status effects."
			})] }), activeCampaign && onAssignCharacterToCampaign && otherCharacters.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleAssignSubmit,
				className: "flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					"aria-label": "Place character into this campaign",
					value: assignCharId,
					onChange: (e) => setAssignCharId(e.target.value),
					className: "min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Move character into campaign..."
					}), otherCharacters.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: c.id,
						children: [
							c.name,
							" (",
							SYSTEM_SHORT_LABELS[c.system],
							" Lvl ",
							c.level,
							")"
						]
					}, c.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: !assignCharId || assigning,
					className: "min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 dark:bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 disabled:opacity-40 whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Place Here"]
				})]
			})]
		}), partyRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-slate-500 dark:text-slate-400 py-2",
			children: "No characters are placed in this campaign yet. Place a character above or share the campaign invite link with players."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-slate-100 dark:divide-slate-800",
			children: partyRows.map(({ rowKey, character, playerName, isOnline }) => {
				const ac = calculateArmorClass(character);
				const isPlaced = placedTokens.some((t) => t.characterId === character.id || t.id === `tok-${character.id}`);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 sm:w-56 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-semibold text-sm text-slate-900 dark:text-slate-100 truncate flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: character.name
									}), isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3" }), "Online"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-500 dark:text-slate-400 truncate",
									children: [
										playerName ? `${playerName} · ` : "",
										SYSTEM_SHORT_LABELS[character.system],
										" Lvl ",
										character.level,
										" ",
										character.className
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5 text-slate-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-slate-500 dark:text-slate-400",
											children: "AC"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-testid": `dm-summary-ac-${character.id}`,
											className: "font-mono-tabular text-sm font-bold text-slate-900 dark:text-slate-100",
											children: ac.standard
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-mono-tabular text-slate-600 dark:text-slate-400",
									children: [
										"HP ",
										character.hp.current,
										"/",
										character.hp.max
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-slate-400 mb-0.5 sm:hidden",
									children: "Status Effects"
								}), character.conditions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: "No status effects"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-center gap-x-3 gap-y-1",
									children: character.conditions.map((cond) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [cond.name, cond.value !== void 0 ? ` ${cond.value}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Remove ${cond.name} from ${character.name}`,
											onClick: () => onQuickRemoveCondition(character, cond.name),
											className: "p-0.5 rounded hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-700 dark:text-amber-300",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
										})]
									}, `${rowKey}:${cond.name}`))
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onInspectCharacter(character, "sheet", playerName),
								className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "w-3.5 h-3.5" }), "Full Sheet"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onInspectCharacter(character, "conditions", playerName),
								className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), "Conditions"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onInspectCharacter(character, "items", playerName),
								className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, { className: "w-3.5 h-3.5" }), "Add Item"]
							}),
							onPlaceCharacterOnMap && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onPlaceCharacterOnMap(character, playerName),
								className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-rose-700 text-white text-xs font-medium whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), isPlaced ? "Sync Token" : "Place on Map"]
							})
						]
					})]
				}, rowKey);
			})
		})]
	});
};
// src/components/HomebrewStudioView.tsx
var HB_CATEGORIES = [
	"Weapon",
	"Armor",
	"Magic Weapon",
	"Magic Armor",
	"Spell",
	"Feat",
	"Class",
	"Subclass"
];
var CATEGORY_DESCRIPTIONS = {
	Weapon: "Mundane melee and ranged armaments with edition-specific damage dice, critical ranges, traits, bulk/weight, and weapon masteries.",
	Armor: "Light, medium, heavy armor, and shields with base AC, DEX caps, armor check penalties, arcane spell failure, and bulk.",
	"Magic Weapon": "Enchanted weapons with enhancement bonuses, fundamental & property runes, caster level, aura, rarity, attunement, and crafting rules.",
	"Magic Armor": "Enchanted armor and runic shields with AC bonuses, resilient/potency runes, resistances, and construction requirements.",
	Spell: "Custom arcane, divine, occult, or primal spells with casting actions, components, traditions, saves, spell resistance, and heightening/upcasting.",
	Feat: "Origin, general, combat, class, skill, and epic boon feats with official edition categories, traits, and prerequisites.",
	Class: "Playable base classes with Hit Die, BAB/proficiency chassis, key attributes, saving throws, and weapon mastery progression.",
	Subclass: "Archetypes, Bloodlines, Instincts, Doctrines, Sacred Oaths, and Arcane Traditions tied to a parent class."
};
var HomebrewStudioView = ({ activeSystem, authorDefault, onAddHomebrewSpellToCharacter, onAddHomebrewWeaponToCharacter }) => {
	const { user, isSignedIn } = useAuth();
	const [items, setItems] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [systemFilter, setSystemFilter] = (0, import_react.useState)(activeSystem);
	const [categoryFilter, setCategoryFilter] = (0, import_react.useState)("Weapon");
	const [sortBy, setSortBy] = (0, import_react.useState)("popular");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [bookmarks, setBookmarks] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("tome_hb_bookmarks");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [showCreateModal, setShowCreateModal] = (0, import_react.useState)(false);
	const [feedback, setFeedback] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!isSignedIn || !user) return;
		let active = true;
		loadUserHomebrewBookmarks(user.uid).then((ids) => {
			if (active && Array.isArray(ids)) setBookmarks(ids);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [isSignedIn, user?.uid]);
	const [title, setTitle] = (0, import_react.useState)("");
	const [system, setSystem] = (0, import_react.useState)(activeSystem);
	const [category, setCategory] = (0, import_react.useState)("Weapon");
	const [author, setAuthor] = (0, import_react.useState)(authorDefault || "Community Creator");
	const [itemProperties, setItemProperties] = (0, import_react.useState)(() => buildDefaultItemProperties(activeSystem, "Weapon"));
	const [summary, setSummary] = (0, import_react.useState)("");
	const [mechanicsText, setMechanicsText] = (0, import_react.useState)("");
	const [formError, setFormError] = (0, import_react.useState)("");
	const activeSchema = (0, import_react.useMemo)(() => getEditionCategorySchema(system, category), [system, category]);
	const derivedStats = (0, import_react.useMemo)(() => summarizeItemProperties(system, category, itemProperties), [
		system,
		category,
		itemProperties
	]);
	function openCreateModal() {
		setSystem(systemFilter);
		setCategory(categoryFilter);
		setItemProperties(buildDefaultItemProperties(systemFilter, categoryFilter));
		setFormError("");
		setShowCreateModal(true);
	}
	function handleFormEditionChange(nextSystem) {
		setSystem(nextSystem);
		setItemProperties(buildDefaultItemProperties(nextSystem, category));
	}
	function handleFormCategoryChange(nextCategory) {
		setCategory(nextCategory);
		setItemProperties(buildDefaultItemProperties(system, nextCategory));
	}
	function handlePropertyChange(fieldId, nextValue) {
		setItemProperties((prev) => ({
			...prev,
			[fieldId]: nextValue
		}));
	}
	const [allEntries, setAllEntries] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setLoading(true);
		const unsub = subscribeHomebrewInFirestore((entries) => {
			setAllEntries(entries);
			setLoading(false);
		});
		return () => unsub();
	}, []);
	(0, import_react.useEffect)(() => {
		const q = searchQuery.trim().toLowerCase();
		let filtered = allEntries.filter((entry) => {
			if (entry.system !== systemFilter) return false;
			if (entry.category !== categoryFilter) return false;
			if (!q) return true;
			return `${entry.title} ${entry.author} ${entry.summary} ${entry.mechanicsText} ${entry.levelOrCr} ${entry.damageDice ?? ""} ${entry.saveOrAc ?? ""}`.toLowerCase().includes(q);
		});
		if (sortBy === "newest") filtered = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
		else filtered = [...filtered].sort((a, b) => b.upvotes - a.upvotes);
		setItems(filtered);
	}, [
		allEntries,
		systemFilter,
		categoryFilter,
		sortBy,
		searchQuery
	]);
	async function handleUpvote(id) {
		if (!isSignedIn || !user) {
			setFeedback("Sign in with Google to upvote community homebrew.");
			window.setTimeout(() => setFeedback(""), 3500);
			return;
		}
		const entry = allEntries.find((it) => it.id === id);
		if (!entry) return;
		try {
			const updated = await toggleHomebrewUpvoteInFirestore(user, entry);
			setAllEntries((prev) => prev.map((it) => it.id === id ? updated : it));
		} catch (err) {
			console.error(err);
		}
	}
	function toggleBookmark(id) {
		setBookmarks((prev) => {
			const willBeBookmarked = !prev.includes(id);
			const next = willBeBookmarked ? [...prev, id] : prev.filter((x) => x !== id);
			try {
				localStorage.setItem("tome_hb_bookmarks", JSON.stringify(next));
			} catch {}
			if (isSignedIn && user) setUserHomebrewBookmark(user.uid, id, willBeBookmarked).catch(() => {});
			return next;
		});
	}
	async function handleCreateSubmit(e) {
		e.preventDefault();
		if (!isSignedIn || !user) {
			setFormError("Sign in with Google first to publish community homebrew.");
			return;
		}
		if (!title.trim() || !summary.trim()) {
			setFormError("Title and summary are required to publish.");
			return;
		}
		setFormError("");
		try {
			const cleanedProps = {};
			for (const pair of derivedStats.labeledPairs) cleanedProps[pair.label] = pair.value;
			const created = await createHomebrewInFirestore(user, {
				title: title.trim(),
				system,
				category,
				author: author.trim() || "Community Creator",
				levelOrCr: derivedStats.levelOrCr,
				damageDice: derivedStats.damageDice,
				saveOrAc: derivedStats.saveOrAc,
				itemProperties: cleanedProps,
				summary: summary.trim(),
				mechanicsText: mechanicsText.trim() || summary.trim()
			});
			if (systemFilter !== system || categoryFilter !== category) {
				setSystemFilter(system);
				setCategoryFilter(category);
			}
			setShowCreateModal(false);
			setTitle("");
			setSummary("");
			setMechanicsText("");
			setFeedback(`Published "${created.title}" (${SYSTEM_SHORT_LABELS[created.system]} ${created.category}) to Cloud Firestore Homebrew.`);
			window.setTimeout(() => setFeedback(""), 3500);
		} catch (err) {
			console.error(err);
			setFormError("Unable to publish homebrew to Cloud Firestore.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col xl:flex-row xl:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-rose-700 dark:text-rose-400",
							children: "Community Shared Content Repository"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5",
							children: "Homebrew Studio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
							children: "Build edition-accurate weapons, armor, magic gear, spells, feats, classes, and subclasses across PF1e, PF2e, 5e, and 5.5e."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "open-create-homebrew-btn",
							onClick: openCreateModal,
							className: "min-h-[44px] sm:min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }),
								"Create ",
								categoryFilter
							]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								"aria-label": `Search ${SYSTEM_SHORT_LABELS[systemFilter]} ${categoryFilter} homebrew`,
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: `Search ${SYSTEM_SHORT_LABELS[systemFilter]} ${categoryFilter.toLowerCase()} entries or authors...`,
								className: "w-full min-h-[42px] sm:min-h-0 pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "tablist",
								"aria-label": "Homebrew Edition",
								className: "w-full sm:w-auto flex flex-nowrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar",
								children: HOMEBREW_EDITION_ORDER.map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "tab",
									"aria-selected": systemFilter === sys,
									onClick: () => setSystemFilter(sys),
									className: `min-h-[38px] sm:min-h-[32px] flex-1 sm:flex-initial px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${systemFilter === sys ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
									children: SYSTEM_SHORT_LABELS[sys]
								}, sys))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "Sort homebrew",
								value: sortBy,
								onChange: (e) => setSortBy(e.target.value),
								className: "min-h-[42px] sm:min-h-[38px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "popular",
									children: "Most Upvoted"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "newest",
									children: "Newest First"
								})]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "tablist",
							"aria-label": "Homebrew Category",
							className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
							children: HB_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": categoryFilter === cat,
								onClick: () => setCategoryFilter(cat),
								className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${categoryFilter === cat ? "bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
								children: cat
							}, cat))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-slate-800 dark:text-slate-200",
									children: [
										SYSTEM_LABELS[systemFilter],
										" · ",
										categoryFilter,
										":"
									]
								}),
								" ",
								CATEGORY_DESCRIPTIONS[categoryFilter]
							]
						})]
					})]
				})]
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200",
				children: feedback
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					1,
					2,
					3,
					4
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse" }, n))
			}) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-base font-medium text-slate-800 dark:text-slate-200",
					children: [
						"No ",
						SYSTEM_SHORT_LABELS[systemFilter],
						" ",
						categoryFilter.toLowerCase(),
						" entries match your search."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openCreateModal,
					className: "min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }),
						"Publish ",
						SYSTEM_SHORT_LABELS[systemFilter],
						" ",
						categoryFilter
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: items.map((item) => {
					const isBookmarked = bookmarks.includes(item.id);
					const propEntries = item.itemProperties ? Object.entries(item.itemProperties) : [];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-rose-700 dark:text-rose-400",
												children: SYSTEM_SHORT_LABELS[item.system]
											}),
											" ",
											"· ",
											item.category,
											" · ",
											item.levelOrCr
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular shrink-0",
										children: item.createdAt
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: [
										"by ",
										item.author,
										item.damageDice ? ` · ${item.damageDice}` : "",
										item.saveOrAc ? ` · ${item.saveOrAc}` : ""
									]
								})] }),
								propEntries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "grid grid-cols-2 gap-x-3 gap-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs",
									children: propEntries.map(([label, val]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-[11px] text-slate-500 dark:text-slate-400 truncate",
											children: label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-medium text-slate-800 dark:text-slate-200 font-mono-tabular break-words",
											children: val
										})]
									}, label))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
									children: item.summary
								}),
								item.mechanicsText && item.mechanicsText !== item.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed",
									children: item.mechanicsText
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-label": `Upvote ${item.title}`,
										onClick: () => handleUpvote(item.id),
										className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular font-medium hover:bg-slate-100 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowBigUp, { className: "w-4 h-4 text-rose-700 dark:text-rose-400" }), item.upvotes]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-label": `Bookmark ${item.title}`,
										onClick: () => toggleBookmark(item.id),
										className: `min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium ${isBookmarked ? "border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-700" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-3.5 h-3.5" }), isBookmarked ? "Saved" : "Save"]
									})]
								}),
								item.category === "Spell" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onAddHomebrewSpellToCharacter({
											name: item.title,
											baseLevel: parseInt(item.levelOrCr.match(/\d+/)?.[0] ?? "1", 10) || 1,
											school: item.itemProperties?.["School of Magic"] || item.itemProperties?.["School & Subschool / Descriptors"] || "Homebrew",
											castingTime: item.itemProperties?.["Casting Time"] || item.itemProperties?.["Cast Actions"] || "1 Action",
											range: item.itemProperties?.["Range"] || item.itemProperties?.["Range & Area"] || item.itemProperties?.["Range / Area / Targets"] || "60 ft",
											areaType: "single",
											damageDice: item.damageDice || "3d8",
											scalingDicePerLevel: "1d8",
											scalingStep: 1,
											damageType: "force",
											description: item.mechanicsText,
											system: item.system
										});
										setFeedback(`Added homebrew spell "${item.title}" to your active character.`);
									},
									className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), "Add to Spellbook"]
								}),
								(item.category === "Weapon" || item.category === "Magic Weapon") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onAddHomebrewWeaponToCharacter(item);
										setFeedback(`Added "${item.title}" to your active character's weapons.`);
									},
									className: "min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Add to Weapons"]
								})
							]
						})]
					}, item.id);
				})
			}),
			showCreateModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Create Homebrew Content",
				className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#111014]/80 p-0 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCreateSubmit,
					className: "w-full max-w-3xl max-h-[92dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden rounded-t-2xl sm:rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 flex items-center justify-between gap-2 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100",
								children: "Publish Community Homebrew"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
								children: "Select an edition (PF1e, PF2e, 5e, or 5.5e) to populate every sourcebook characteristic for your creation."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close modal",
								onClick: () => setShowCreateModal(false),
								className: "w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 space-y-4",
							children: [
								formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-rose-700 dark:text-rose-400",
									children: formError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: "1. Choose Edition Source Material (PF1e → PF2e → 5e → 5.5e)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										role: "tablist",
										"aria-label": "Creation Edition",
										className: "grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-[#1A1820] border border-slate-200 dark:border-slate-800",
										children: HOMEBREW_EDITION_ORDER.map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"data-testid": `create-edition-${sys}`,
											"aria-selected": system === sys,
											onClick: () => handleFormEditionChange(sys),
											className: `min-h-[38px] px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${system === sys ? "bg-rose-700 text-white" : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"}`,
											children: SYSTEM_SHORT_LABELS[sys]
										}, sys))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block sm:col-span-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Creation Title"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												"data-testid": "homebrew-title-input",
												value: title,
												onChange: (e) => setTitle(e.target.value),
												placeholder: `e.g. Custom ${category}`,
												className: "mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Category"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												"aria-label": "Creation Category",
												value: category,
												onChange: (e) => handleFormCategoryChange(e.target.value),
												className: "mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm",
												children: HB_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: cat,
													children: cat
												}, cat))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-600 dark:text-slate-400",
												children: "Author Handle"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: author,
												onChange: (e) => setAuthor(e.target.value),
												className: "mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "edition-source-characteristics",
									className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-3.5 sm:p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-xs font-semibold text-[#E8B95C]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-testid": "edition-source-reference",
												children: activeSchema.sourceReference
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400",
											children: [activeSchema.fields.length, " properties"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
										children: activeSchema.fields.map((field) => {
											const val = itemProperties[field.id] ?? "";
											const spanClass = field.wide ? "sm:col-span-2 lg:col-span-3" : "";
											if (field.kind === "select") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: `block ${spanClass}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-slate-700 dark:text-slate-300",
													children: field.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													"aria-label": field.label,
													value: val,
													onChange: (e) => handlePropertyChange(field.id, e.target.value),
													className: "mt-1 w-full min-h-[40px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm",
													children: (field.options ?? []).map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: opt,
														children: opt
													}, opt))
												})]
											}, field.id);
											if (field.kind === "multiselect") {
												const selectedSet = new Set(val.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `space-y-1.5 ${spanClass}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-medium text-slate-700 dark:text-slate-300",
															children: field.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															"aria-label": field.label,
															value: val,
															onChange: (e) => handlePropertyChange(field.id, e.target.value),
															placeholder: "Tap traits below or type custom comma-separated traits...",
															className: "mt-1 w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex flex-wrap gap-1.5",
														children: (field.options ?? []).map((opt) => {
															const active = selectedSet.has(opt.toLowerCase());
															return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-pressed": active,
																onClick: () => handlePropertyChange(field.id, toggleMultiselectValue(val, opt)),
																className: `min-h-[32px] px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${active ? "bg-rose-700 text-white border-rose-600" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-[#D99A32]"}`,
																children: opt
															}, opt);
														})
													})]
												}, field.id);
											}
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: `block ${spanClass}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-slate-700 dark:text-slate-300",
													children: field.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													"aria-label": field.label,
													value: val,
													onChange: (e) => handlePropertyChange(field.id, e.target.value),
													placeholder: field.placeholder,
													className: `mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm ${field.monospace ? "font-mono-tabular" : ""}`
												})]
											}, field.id);
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "Short Summary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										"data-testid": "homebrew-summary-input",
										value: summary,
										onChange: (e) => setSummary(e.target.value),
										placeholder: "One-sentence pitch of what this creation does.",
										className: "mt-1 w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "Full Mechanical Rules & Scaling"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 3,
										value: mechanicsText,
										onChange: (e) => setMechanicsText(e.target.value),
										placeholder: "Describe special effects, triggers, lore, or level-by-level scaling...",
										className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
									})]
								}),
								title.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-rose-700 dark:text-rose-400 font-medium",
											children: [
												"Preview · ",
												SYSTEM_SHORT_LABELS[system],
												" · ",
												category,
												" ·",
												" ",
												derivedStats.levelOrCr
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-base font-semibold text-slate-900 dark:text-slate-100",
											children: title
										}),
										derivedStats.labeledPairs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300",
											children: derivedStats.labeledPairs.slice(0, 6).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-slate-800 dark:text-slate-200",
													children: [p.label, ":"]
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular",
													children: p.value
												})
											] }, p.label))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-600 dark:text-slate-400",
											children: mechanicsText || summary
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 flex flex-col-reverse sm:flex-row sm:justify-end gap-2 px-4 sm:px-6 py-3.5 pb-safe border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowCreateModal(false),
								className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium whitespace-nowrap",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								"data-testid": "homebrew-create-submit",
								className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 whitespace-nowrap",
								children: "Publish to Database"
							})]
						})
					]
				})
			})
		]
	});
};
// src/components/MonsterCodexSearchPanel.tsx
var EDITION_OPTIONS$1 = [
	{
		value: "all",
		label: "All Editions (4)"
	},
	{
		value: "5e-2024",
		label: SYSTEM_LABELS["5e-2024"]
	},
	{
		value: "5e-2014",
		label: SYSTEM_LABELS["5e-2014"]
	},
	{
		value: "pf2e",
		label: SYSTEM_LABELS.pf2e
	},
	{
		value: "pf1e",
		label: SYSTEM_LABELS.pf1e
	}
];
var MonsterCodexSearchPanel = ({ defaultSystem, campaignName, onDeckMonsters, onStageMonster, onPlaceMonsterNow, mode = "embedded", onClose }) => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [systemFilter, setSystemFilter] = (0, import_react.useState)(defaultSystem);
	const [sourceBookFilter, setSourceBookFilter] = (0, import_react.useState)("all");
	const [creatureTypeFilter, setCreatureTypeFilter] = (0, import_react.useState)("all");
	const [expandedId, setExpandedId] = (0, import_react.useState)(null);
	const [recentAction, setRecentAction] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setSystemFilter(defaultSystem);
		setSourceBookFilter("all");
	}, [defaultSystem]);
	const availableBooks = (0, import_react.useMemo)(() => getCodexBooksForSystem(MONSTER_CODEX, systemFilter), [systemFilter]);
	const creatureTypes = (0, import_react.useMemo)(() => getCreatureTypes(MONSTER_CODEX), []);
	(0, import_react.useEffect)(() => {
		if (sourceBookFilter !== "all" && !availableBooks.includes(sourceBookFilter)) setSourceBookFilter("all");
	}, [availableBooks, sourceBookFilter]);
	const results = (0, import_react.useMemo)(() => searchMonsterCodex(MONSTER_CODEX, {
		query,
		system: systemFilter,
		sourceBook: sourceBookFilter,
		creatureType: creatureTypeFilter
	}), [
		query,
		systemFilter,
		sourceBookFilter,
		creatureTypeFilter
	]);
	const stagedQtyById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const item of onDeckMonsters) map.set(item.monsterId, item.quantity);
		return map;
	}, [onDeckMonsters]);
	function flashFeedback(msg) {
		setRecentAction(msg);
		window.setTimeout(() => {
			setRecentAction((curr) => curr === msg ? "" : curr);
		}, 2800);
	}
	function handleStage(entry) {
		onStageMonster(toStagedMonster(entry, 1));
		flashFeedback(`Added ${entry.name} to On Deck`);
	}
	function handlePlace(entry) {
		if (!onPlaceMonsterNow) return;
		onPlaceMonsterNow(toStagedMonster(entry, 1));
		flashFeedback(`Placed ${entry.name} onto battlemap`);
	}
	const panelBody = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col h-full min-h-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: [
							"DM Bestiary Search · ",
							MONSTER_CODEX.length,
							" creatures across",
							" ",
							getCodexBooksForSystem(MONSTER_CODEX, "all").length,
							" codex books"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate",
						children: ["Monster Codex", campaignName ? ` · ${campaignName}` : ""]
					})]
				}), mode === "modal" && onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close Monster Codex",
					onClick: onClose,
					className: "w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-3 space-y-2.5 border-b border-slate-200 dark:border-slate-800",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							"aria-label": "Search Monster Codex",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search creatures by name, CR/level, type, codex book, or ability...",
							className: "w-full min-h-[42px] sm:min-h-[38px] pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Filter by Edition"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "Codex Edition",
									value: systemFilter,
									onChange: (e) => setSystemFilter(e.target.value),
									className: "w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: EDITION_OPTIONS$1.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: opt.value,
										children: opt.label
									}, opt.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Filter by Monster Codex Book"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Monster Codex Book",
									value: sourceBookFilter,
									onChange: (e) => setSourceBookFilter(e.target.value),
									className: "w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "all",
										children: [
											"All Codex Books (",
											availableBooks.length,
											")"
										]
									}), availableBooks.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: book,
										children: book
									}, book))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Filter by Creature Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Creature Type",
									value: creatureTypeFilter,
									onChange: (e) => setCreatureTypeFilter(e.target.value),
									className: "w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Creature Types"
									}), creatureTypes.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: type,
										children: type
									}, type))]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular",
							children: [
								"Showing ",
								results.length,
								" matching",
								" ",
								results.length === 1 ? "creature" : "creatures"
							]
						}), recentAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							role: "status",
							className: "font-medium text-emerald-700 dark:text-emerald-400",
							children: recentAction
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 ${mode === "embedded" ? "max-h-[400px]" : "max-h-[58vh]"}`,
				children: results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-10 px-4 text-center space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-slate-700 dark:text-slate-300",
						children: "No creatures matched your codex search."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setQuery("");
							setSystemFilter("all");
							setSourceBookFilter("all");
							setCreatureTypeFilter("all");
						},
						className: "min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
						children: "Show All Editions & Codex Books"
					})]
				}) : results.map((entry) => {
					const onDeckQty = stagedQtyById.get(entry.id) ?? 0;
					const isExpanded = expandedId === entry.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 px-1 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "w-2.5 h-2.5 rounded-full shrink-0",
											style: { backgroundColor: entry.color }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setExpandedId((curr) => curr === entry.id ? null : entry.id),
											"aria-expanded": isExpanded,
											className: "font-semibold text-sm text-slate-900 dark:text-slate-100 hover:text-rose-700 dark:hover:text-rose-400 text-left truncate inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: entry.name
											}), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
										}),
										onDeckQty > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400 shrink-0",
											children: [
												"· ",
												onDeckQty,
												" on deck"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-semibold text-slate-700 dark:text-slate-300",
											children: entry.crOrLevel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											entry.size,
											" ",
											entry.creatureType
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular",
											children: [
												"AC ",
												entry.ac,
												" / HP ",
												entry.hpMax,
												" / Init",
												" ",
												entry.initMod >= 0 ? `+${entry.initMod}` : entry.initMod
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											SYSTEM_SHORT_LABELS[entry.system],
											" · ",
											entry.sourceBook
										] })
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleStage(entry),
									"aria-label": `Add ${entry.name} to On Deck`,
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "On Deck"]
								}), onPlaceMonsterNow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handlePlace(entry),
									"aria-label": `Place ${entry.name} on Map`,
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), "Place Now"]
								})]
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pl-4.5 text-xs text-slate-600 dark:text-slate-300 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: entry.summary }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono-tabular text-[11px] text-slate-700 dark:text-slate-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Actions:" }),
										" ",
										entry.actionsSummary
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										"Speed ",
										entry.speed,
										" · Footprint",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular",
											children: [
												entry.sizeSquares,
												"×",
												entry.sizeSquares,
												" sq"
											]
										}),
										" ",
										"· Source: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3 h-3 inline -mt-0.5" }),
										" ",
										entry.sourceBook
									]
								})
							]
						})]
					}, entry.id);
				})
			})
		]
	});
	if (mode === "modal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "DM Monster Codex Search",
		className: "fixed inset-0 z-50 bg-[#1A1820] backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: (e) => {
			if (e.target === e.currentTarget && onClose) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 max-h-[90dvh] flex flex-col",
			children: [panelBody, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400" }), "Stage enemies On Deck or drop them straight onto the active map."]
				}), onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-800 text-xs font-medium whitespace-nowrap",
					children: "Done"
				})]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4",
		children: panelBody
	});
};
// src/data/npcCodexData.ts
/**
* Multi-Edition NPC Codex covering official NPC statblocks across:
* - D&D 5.5 (2024): Monster Manual (2024) NPCs & DMG (2024)
* - D&D 5e (2014): Monster Manual (2014) Appendix B & Volo's Guide Appendix B
* - Pathfinder 2e: NPC Core (Remaster), GM Core, & Gamemastery Guide
* - Pathfinder 1e: NPC Codex, GameMastery Guide, & Villain Codex
*/
var NPC_CODEX = [
	{
		id: "npc-5e24-commoner",
		name: "Commoner",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 0",
		crSort: 0,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 10,
		hpMax: 4,
		initMod: 0,
		speed: 30,
		color: "#64748b",
		summary: "Everyday villager, artisan, or tavern hand caught in the crossfire of adventure.",
		actionsSummary: "Club (+2, 2 bludgeoning) · Training: Craft or local rumor specialist.",
		tags: [
			"civilian",
			"town",
			"villager",
			"merchant"
		]
	},
	{
		id: "npc-5e24-noble",
		name: "Noble",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Noble & Civilian",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 9,
		initMod: 1,
		speed: 30,
		color: "#7c3aed",
		summary: "Aristocrat, magistrate, or guild patron skilled in courtly fencing and persuasion.",
		actionsSummary: "Rapier (+3, 5 piercing) · Parry Reaction (+2 AC).",
		tags: [
			"aristocrat",
			"patron",
			"court",
			"social"
		]
	},
	{
		id: "npc-5e24-guard",
		name: "Guard",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 11,
		initMod: 1,
		speed: 30,
		color: "#2563eb",
		summary: "Watchman, castle sentry, or caravan escort trained in spear-and-shield patrol duty.",
		actionsSummary: "Spear (+3, 4 piercing or thrown 20/60 ft.).",
		tags: [
			"watch",
			"city",
			"patrol",
			"soldier"
		]
	},
	{
		id: "npc-5e24-bandit",
		name: "Bandit",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 11,
		initMod: 1,
		speed: 30,
		color: "#b45309",
		summary: "Highwayman, brigand, or dockside cutthroat operating in ambush packs.",
		actionsSummary: "Scimitar (+3, 4 slashing) · Light Crossbow (+3, 5 piercing).",
		tags: [
			"outlaw",
			"road",
			"ambush",
			"brigand"
		]
	},
	{
		id: "npc-5e24-cultist",
		name: "Cultist",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Clergy & Cult",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 9,
		initMod: 1,
		speed: 30,
		color: "#7f1d1d",
		summary: "Masked zealot devoted to a forbidden dark power or secret cabal.",
		actionsSummary: "Ritual Sickle (+3, 4 slashing + 1 necrotic) · Dark Devotion.",
		tags: [
			"cult",
			"fanatic",
			"secret",
			"ritual"
		]
	},
	{
		id: "npc-5e24-priest-acolyte",
		name: "Priest Acolyte",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/4",
		crSort: .25,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 11,
		initMod: 0,
		speed: 30,
		color: "#ca8a04",
		summary: "Junior temple attendant offering healing prayers, blessings, and sanctuary.",
		actionsSummary: "Mace (+2, 3 bludgeoning) · Radiant Flame (5 radiant) · Cure Wounds, Bless.",
		tags: [
			"cleric",
			"healer",
			"temple",
			"ally"
		]
	},
	{
		id: "npc-5e24-warrior-infantry",
		name: "Warrior Infantry",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 19,
		initMod: 1,
		speed: 30,
		color: "#1d4ed8",
		summary: "Drilled foot soldier fighting effectively alongside formation allies.",
		actionsSummary: "Spear (+4, 6 piercing) · Pack Tactics when beside an ally.",
		tags: [
			"soldier",
			"army",
			"formation",
			"garrison"
		]
	},
	{
		id: "npc-5e24-scout",
		name: "Scout",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Guild & Adventurer",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 16,
		initMod: 2,
		speed: 30,
		color: "#15803d",
		summary: "Wilderness tracker, outrider, or bounty hunter skilled with bow and stealth.",
		actionsSummary: "Multiattack (2): Shortsword (+4, 5 piercing) or Longbow (+4, 6 piercing).",
		tags: [
			"ranger",
			"tracker",
			"wilderness",
			"archer"
		]
	},
	{
		id: "npc-5e24-tough",
		name: "Tough (Thug)",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 32,
		initMod: 1,
		speed: 30,
		color: "#92400e",
		summary: "Bruiser, tavern bouncer, or guild enforcer who relies on Pack Tactics and muscle.",
		actionsSummary: "Mace (+4, 5 bludgeoning) · Heavy Crossbow (+3, 6 piercing) · Pack Tactics.",
		tags: [
			"enforcer",
			"bouncer",
			"thug",
			"alley"
		]
	},
	{
		id: "npc-5e24-performer",
		name: "Performer",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 27,
		initMod: 3,
		speed: 30,
		color: "#db2777",
		summary: "Traveling minstrel, actor, or acrobat captivating taverns and royal courts.",
		actionsSummary: "Shortsword (+5, 6 piercing) · Inspiring Performance (ally gains temp HP).",
		tags: [
			"bard",
			"tavern",
			"entertainer",
			"social"
		]
	},
	{
		id: "npc-5e24-pirate",
		name: "Pirate",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1",
		crSort: 1,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 14,
		hpMax: 33,
		initMod: 3,
		speed: 30,
		color: "#0f766e",
		summary: "Daring deckhand and boarding raider armed with cutlass and concealed daggers.",
		actionsSummary: "Multiattack (2): Envenomed Dagger (+5, 5 piercing + 2 poison).",
		tags: [
			"nautical",
			"ship",
			"swashbuckler",
			"raider"
		]
	},
	{
		id: "npc-5e24-spy",
		name: "Spy",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 1",
		crSort: 1,
		role: "Criminal & Outlaw",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 27,
		initMod: 4,
		speed: 30,
		color: "#475569",
		summary: "Informant, covert courier, or royal agent using Cunning Action and Sneak Attack.",
		actionsSummary: "Shortsword (+4, 5 piercing + 7 Sneak Attack) · Hand Crossbow (+4, 5 piercing).",
		tags: [
			"rogue",
			"intrigue",
			"espionage",
			"stealth"
		]
	},
	{
		id: "npc-5e24-mage-apprentice",
		name: "Mage Apprentice",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 49,
		initMod: 2,
		speed: 30,
		color: "#6366f1",
		summary: "Academy scholar or hedge arcanist flinging force bolts and protective wards.",
		actionsSummary: "Multiattack (2): Arcane Burst (+5, 14 force) · Misty Step, Disguise Self, Ice Knife.",
		tags: [
			"wizard",
			"arcane",
			"academy",
			"caster"
		]
	},
	{
		id: "npc-5e24-berserker",
		name: "Berserker",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Mercenary & Warrior",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 67,
		initMod: 1,
		speed: 30,
		color: "#dc2626",
		summary: "Fierce tribal raider or blood-frenzied shock trooper wielding a greataxe.",
		actionsSummary: "Greataxe (+5, 9 slashing) · Bloodied Frenzy (advantage when bloodied).",
		tags: [
			"barbarian",
			"raider",
			"melee",
			"brute"
		]
	},
	{
		id: "npc-5e24-cultist-fanatic",
		name: "Cultist Fanatic",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Clergy & Cult",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 44,
		initMod: 2,
		speed: 30,
		color: "#991b1b",
		summary: "Cell leader commanding lesser cultists with eldritch curses and Hold Person.",
		actionsSummary: "Pact Blade (+4, 6 slashing + 7 necrotic) · Hold Person, Spiritual Weapon.",
		tags: [
			"cult",
			"leader",
			"caster",
			"dark"
		]
	},
	{
		id: "npc-5e24-druid",
		name: "Druid",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 44,
		initMod: 1,
		speed: 30,
		color: "#16a34a",
		summary: "Grove warden who commands vines, thunder, and primal healing.",
		actionsSummary: "Multiattack (2): Vine Staff (+4, 7 bludgeoning) or Verdant Wisp (+4, 9 radiant) · Entangle, Thunderwave.",
		tags: [
			"nature",
			"forest",
			"caster",
			"healer"
		]
	},
	{
		id: "npc-5e24-priest",
		name: "Priest",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 38,
		initMod: 0,
		speed: 30,
		color: "#eab308",
		summary: "High temple cleric able to channel radiant wrath and restore wounded heroes.",
		actionsSummary: "Multiattack (2): Mace (+5, 6 bludgeoning + 5 radiant) or Radiant Flame · Spirit Guardians, Cure Wounds.",
		tags: [
			"cleric",
			"temple",
			"healer",
			"divine"
		]
	},
	{
		id: "npc-5e24-bandit-captain",
		name: "Bandit Captain",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 52,
		initMod: 3,
		speed: 30,
		color: "#c2410c",
		summary: "Charismatic outlaw chieftain or smuggler boss leading highway ambushes.",
		actionsSummary: "Multiattack (2): Scimitar (+5, 6 slashing) or Pistol (+5, 8 piercing) · Parry Reaction.",
		tags: [
			"leader",
			"outlaw",
			"boss",
			"pirate"
		]
	},
	{
		id: "npc-5e24-knight",
		name: "Knight",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Guard & Soldier",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 52,
		initMod: 0,
		speed: 30,
		color: "#1e40af",
		summary: "Plate-armored champion sworn to a crown, order, or sacred oath.",
		actionsSummary: "Multiattack (2): Greatsword (+5, 10 slashing + 4 radiant) · Parry Reaction (+2 AC).",
		tags: [
			"paladin",
			"plate",
			"noble",
			"commander"
		]
	},
	{
		id: "npc-5e24-warrior-veteran",
		name: "Warrior Veteran",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Mercenary & Warrior",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 65,
		initMod: 3,
		speed: 30,
		color: "#334155",
		summary: "Battle-hardened mercenary sergeant or retired adventurer ready for any skirmish.",
		actionsSummary: "Multiattack (2): Longsword (+5, 7 slashing) or Heavy Crossbow (+3, 12 piercing) · Parry.",
		tags: [
			"fighter",
			"mercenary",
			"veteran",
			"guard"
		]
	},
	{
		id: "npc-5e24-gladiator",
		name: "Gladiator",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 5",
		crSort: 5,
		role: "Mercenary & Warrior",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 112,
		initMod: 5,
		speed: 30,
		color: "#b91c1c",
		summary: "Arena champion or pit-fighter famous for brutal spear thrusts and shield bashes.",
		actionsSummary: "Multiattack (3): Spear (+7, 11 piercing) · Shield Bash (DC 15 Str or Prone) · Parry (+3 AC).",
		tags: [
			"arena",
			"champion",
			"fighter",
			"duelist"
		]
	},
	{
		id: "npc-5e24-mage",
		name: "Mage",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 6",
		crSort: 6,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 81,
		initMod: 2,
		speed: 30,
		color: "#4f46e5",
		summary: "Master court wizard or guild evoker armed with Fireball, Cone of Cold, and Counterspell.",
		actionsSummary: "Multiattack (3): Arcane Burst (+6, 16 force) · Fireball, Cone of Cold, Counterspell, Shield.",
		tags: [
			"wizard",
			"evoker",
			"arcane",
			"boss"
		]
	},
	{
		id: "npc-5e24-assassin",
		name: "Assassin",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 8",
		crSort: 8,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 97,
		initMod: 7,
		speed: 30,
		color: "#1e1b4b",
		summary: "Contract killer striking from shadow with lethal venoms and Evasion.",
		actionsSummary: "Multiattack (3): Envenomed Shortsword (+7, 7 piercing + 13 poison) · Light Crossbow.",
		tags: [
			"rogue",
			"poison",
			"stealth",
			"boss"
		]
	},
	{
		id: "npc-5e24-archmage",
		name: "Archmage",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 12",
		crSort: 12,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 170,
		initMod: 6,
		speed: 30,
		color: "#312e81",
		summary: "Legendary tower sovereign bending reality with Cone of Cold, Teleport, and Time Stop.",
		actionsSummary: "Multiattack (4): Arcane Burst (+9, 27 force) · Cone of Cold, Lightning Bolt, Counterspell, Misty Step.",
		tags: [
			"wizard",
			"legendary",
			"arcane",
			"high-level"
		]
	},
	{
		id: "npc-5e24-archpriest",
		name: "Archpriest",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 12",
		crSort: 12,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 240,
		initMod: 5,
		speed: 30,
		color: "#d97706",
		summary: "Cathedral hierarch channeling Flame Strike, Mass Cure Wounds, and divine miracles.",
		actionsSummary: "Multiattack (3): Radiant Burst (+9, 25 radiant) · Flame Strike, Mass Cure Wounds, Holy Aura.",
		tags: [
			"cleric",
			"high-level",
			"divine",
			"cathedral"
		]
	},
	{
		id: "npc-5e24-warrior-commander",
		name: "Warrior Commander",
		system: "5e-2024",
		sourceBook: "Monster Manual (2024) NPCs",
		crOrLevel: "CR 10",
		crSort: 10,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 161,
		initMod: 9,
		speed: 30,
		color: "#1e3a8a",
		summary: "Field general and master tactician inspiring allied troops while cleaving foes.",
		actionsSummary: "Multiattack (3): Greatsword (+9, 19 slashing) · Tactical Shift Bonus Action · Parry (+4 AC).",
		tags: [
			"general",
			"commander",
			"fighter",
			"high-level"
		]
	},
	{
		id: "npc-5e14-commoner",
		name: "Commoner",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 0",
		crSort: 0,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 10,
		hpMax: 4,
		initMod: 0,
		speed: 30,
		color: "#64748b",
		summary: "Peasant, tavern keeper, blacksmith, or townsfolk living in the realm.",
		actionsSummary: "Club (+2, 2 bludgeoning).",
		tags: [
			"civilian",
			"villager",
			"innkeeper",
			"town"
		]
	},
	{
		id: "npc-5e14-bandit",
		name: "Bandit",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 11,
		initMod: 1,
		speed: 30,
		color: "#b45309",
		summary: "Roadside brigand, pirate deckhand, or desperate outlaw.",
		actionsSummary: "Scimitar (+3, 4 slashing) · Light Crossbow (+3, 5 piercing).",
		tags: [
			"outlaw",
			"brigand",
			"pirate",
			"road"
		]
	},
	{
		id: "npc-5e14-cultist",
		name: "Cultist",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Clergy & Cult",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 9,
		initMod: 1,
		speed: 30,
		color: "#7f1d1d",
		summary: "Robed initiate pledged to a dark deity, demon prince, or elemental cult.",
		actionsSummary: "Scimitar (+3, 4 slashing) · Dark Devotion (adv vs charmed/frightened).",
		tags: [
			"cult",
			"zealot",
			"dark",
			"secret"
		]
	},
	{
		id: "npc-5e14-guard",
		name: "Guard",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 11,
		initMod: 1,
		speed: 30,
		color: "#2563eb",
		summary: "City watch patrol, gate sentry, or noble household retainer.",
		actionsSummary: "Spear (+3, 4 piercing melee or thrown 20/60 ft.).",
		tags: [
			"watch",
			"sentry",
			"soldier",
			"city"
		]
	},
	{
		id: "npc-5e14-noble",
		name: "Noble",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/8",
		crSort: .125,
		role: "Noble & Civilian",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 9,
		initMod: 1,
		speed: 30,
		color: "#7c3aed",
		summary: "Wealthy landowner, merchant prince, or courtier wielding political influence.",
		actionsSummary: "Rapier (+3, 5 piercing) · Parry Reaction (+2 AC).",
		tags: [
			"court",
			"patron",
			"merchant",
			"aristocrat"
		]
	},
	{
		id: "npc-5e14-acolyte",
		name: "Acolyte",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/4",
		crSort: .25,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 10,
		hpMax: 9,
		initMod: 0,
		speed: 30,
		color: "#ca8a04",
		summary: "Temple initiate capable of Bless, Cure Wounds, and Sacred Flame.",
		actionsSummary: "Club (+2, 2 bludgeoning) · 1st-level Cleric spells (Bless, Cure Wounds, Sanctuary).",
		tags: [
			"cleric",
			"temple",
			"healer",
			"divine"
		]
	},
	{
		id: "npc-5e14-apprentice-wizard",
		name: "Apprentice Wizard",
		system: "5e-2014",
		sourceBook: "Volo's Guide Appendix B",
		crOrLevel: "CR 1/4",
		crSort: .25,
		role: "Spellcaster",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 10,
		hpMax: 9,
		initMod: 0,
		speed: 30,
		color: "#6366f1",
		summary: "Novice mage studying at a wizard’s tower or arcane college.",
		actionsSummary: "Dagger (+2, 2 piercing) · Fire Bolt, Burning Hands, Disguise Self, Shield.",
		tags: [
			"wizard",
			"student",
			"arcane",
			"caster"
		]
	},
	{
		id: "npc-5e14-scout",
		name: "Scout",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Guild & Adventurer",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 16,
		initMod: 2,
		speed: 30,
		color: "#15803d",
		summary: "Frontier ranger, guide, or outrider with Keen Hearing and Sight.",
		actionsSummary: "Multiattack (2): Shortsword (+4, 5 piercing) or Longbow (+4, 6 piercing).",
		tags: [
			"ranger",
			"tracker",
			"wilderness",
			"archer"
		]
	},
	{
		id: "npc-5e14-thug",
		name: "Thug",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 11,
		hpMax: 32,
		initMod: 0,
		speed: 30,
		color: "#92400e",
		summary: "Street tough, gang muscle, or ruthless debt collector.",
		actionsSummary: "Multiattack (2): Mace (+4, 5 bludgeoning) · Heavy Crossbow (+2, 5 piercing) · Pack Tactics.",
		tags: [
			"gang",
			"enforcer",
			"urban",
			"brute"
		]
	},
	{
		id: "npc-5e14-spy",
		name: "Spy",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 1",
		crSort: 1,
		role: "Criminal & Outlaw",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 12,
		hpMax: 27,
		initMod: 2,
		speed: 30,
		color: "#475569",
		summary: "Undercover informant or master pickpocket working for a faction or crown.",
		actionsSummary: "Multiattack (2): Shortsword (+4, 5 piercing + 7 Sneak Attack) · Cunning Action.",
		tags: [
			"rogue",
			"intrigue",
			"stealth",
			"informant"
		]
	},
	{
		id: "npc-5e14-bard",
		name: "Bard",
		system: "5e-2014",
		sourceBook: "Volo's Guide Appendix B",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Guild & Adventurer",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 44,
		initMod: 2,
		speed: 30,
		color: "#db2777",
		summary: "Gifted storyteller and duelist weaving enchanting songs and witty insults.",
		actionsSummary: "Shortsword (+4, 5 piercing) · Vicious Mockery, Charm Person, Invisibility, Shatter · Taunt.",
		tags: [
			"bard",
			"tavern",
			"social",
			"caster"
		]
	},
	{
		id: "npc-5e14-bandit-captain",
		name: "Bandit Captain",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 65,
		initMod: 3,
		speed: 30,
		color: "#c2410c",
		summary: "Dashing pirate captain or brigand chief commanding a band of cutthroats.",
		actionsSummary: "Multiattack (3): 2 Scimitars (+5, 6 slashing) & 1 Dagger (+5, 5 piercing) · Parry.",
		tags: [
			"leader",
			"pirate",
			"outlaw",
			"boss"
		]
	},
	{
		id: "npc-5e14-berserker",
		name: "Berserker",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Mercenary & Warrior",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 67,
		initMod: 1,
		speed: 30,
		color: "#dc2626",
		summary: "Unstoppable reckless warrior hailing from uncivilized northern clans.",
		actionsSummary: "Greataxe (+5, 9 slashing) · Reckless Attack.",
		tags: [
			"barbarian",
			"warrior",
			"reckless",
			"brute"
		]
	},
	{
		id: "npc-5e14-cult-fanatic",
		name: "Cult Fanatic",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Clergy & Cult",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 33,
		initMod: 2,
		speed: 30,
		color: "#991b1b",
		summary: "Zealous cult preacher empowering rituals with Inflict Wounds and Hold Person.",
		actionsSummary: "Multiattack (2): Dagger (+4, 4 piercing) · Hold Person, Spiritual Weapon, Inflict Wounds.",
		tags: [
			"cult",
			"cleric",
			"leader",
			"dark"
		]
	},
	{
		id: "npc-5e14-druid",
		name: "Druid",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 11,
		hpMax: 27,
		initMod: 1,
		speed: 30,
		color: "#16a34a",
		summary: "Hermit circle keeper safeguarding sacred groves with Shillelagh and Barkskin.",
		actionsSummary: "Quarterstaff w/ Shillelagh (+4, 6 bludgeoning) · Entangle, Thunderwave, Barkskin.",
		tags: [
			"nature",
			"wilderness",
			"caster",
			"healer"
		]
	},
	{
		id: "npc-5e14-priest",
		name: "Priest",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 27,
		initMod: 0,
		speed: 30,
		color: "#eab308",
		summary: "Ordained spiritual leader offering Divine Eminence and Spirit Guardians.",
		actionsSummary: "Mace (+2, 3 bludgeoning + Divine Eminence 10 radiant) · Spirit Guardians, Dispel Magic.",
		tags: [
			"cleric",
			"healer",
			"temple",
			"divine"
		]
	},
	{
		id: "npc-5e14-archer",
		name: "Archer",
		system: "5e-2014",
		sourceBook: "Volo's Guide Appendix B",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 75,
		initMod: 4,
		speed: 30,
		color: "#0d9488",
		summary: "Sharpshooter and watchtower marksman capable of deadly Archer’s Eye volleys.",
		actionsSummary: "Multiattack (2): Longbow (+6, 8 piercing + 1d10 Archer’s Eye) · Shortsword.",
		tags: [
			"marksman",
			"ranged",
			"soldier",
			"sniper"
		]
	},
	{
		id: "npc-5e14-knight",
		name: "Knight",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Guard & Soldier",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 52,
		initMod: 0,
		speed: 30,
		color: "#1e40af",
		summary: "Armored banneret whose Leadership inspires nearby allies to hold the line.",
		actionsSummary: "Multiattack (2): Greatsword (+5, 10 slashing) · Leadership (+1d4 to ally rolls) · Parry.",
		tags: [
			"paladin",
			"plate",
			"leader",
			"noble"
		]
	},
	{
		id: "npc-5e14-veteran",
		name: "Veteran",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Mercenary & Warrior",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 58,
		initMod: 1,
		speed: 30,
		color: "#334155",
		summary: "Seasoned sellsword, caravan captain, or veteran city watch officer.",
		actionsSummary: "Multiattack (3): 2 Longswords (+5, 7 slashing) & 1 Shortsword (+5, 6 piercing).",
		tags: [
			"fighter",
			"mercenary",
			"guard",
			"soldier"
		]
	},
	{
		id: "npc-5e14-swashbuckler",
		name: "Swashbuckler",
		system: "5e-2014",
		sourceBook: "Volo's Guide Appendix B",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Guild & Adventurer",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 66,
		initMod: 4,
		speed: 30,
		color: "#0284c7",
		summary: "Flamboyant duelist and rogue noble darting through battle with Suave Defense.",
		actionsSummary: "Multiattack (3): 1 Dagger & 2 Rapiers (+6, 8 piercing) · Lightfooted Bonus Action.",
		tags: [
			"duelist",
			"pirate",
			"rogue",
			"agile"
		]
	},
	{
		id: "npc-5e14-gladiator",
		name: "Gladiator",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 5",
		crSort: 5,
		role: "Mercenary & Warrior",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 112,
		initMod: 2,
		speed: 30,
		color: "#b91c1c",
		summary: "Veteran arena champion combining Brutal weapon strikes with shield slams.",
		actionsSummary: "Multiattack (3): Spear (+7, 11 piercing) or Shield Bash (+7, 9 bludgeoning + Prone) · Parry.",
		tags: [
			"arena",
			"champion",
			"fighter",
			"boss"
		]
	},
	{
		id: "npc-5e14-mage",
		name: "Mage",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 6",
		crSort: 6,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 40,
		initMod: 2,
		speed: 30,
		color: "#4f46e5",
		summary: "9th-level wizard serving royal courts, guilds, or villainous cabals.",
		actionsSummary: "Fire Bolt (+6, 11 fire) · Fireball, Cone of Cold, Fly, Counterspell, Misty Step, Shield.",
		tags: [
			"wizard",
			"arcane",
			"caster",
			"boss"
		]
	},
	{
		id: "npc-5e14-assassin",
		name: "Assassin",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 8",
		crSort: 8,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 78,
		initMod: 3,
		speed: 30,
		color: "#1e1b4b",
		summary: "Deadly guild killer specializing in Assassinate auto-crits and wyvern poison.",
		actionsSummary: "Multiattack (2): Shortsword (+6, 6 piercing + 24 poison DC 15 Con) · Sneak Attack (14).",
		tags: [
			"rogue",
			"poison",
			"stealth",
			"boss"
		]
	},
	{
		id: "npc-5e14-blackguard",
		name: "Blackguard",
		system: "5e-2014",
		sourceBook: "Volo's Guide Appendix B",
		crOrLevel: "CR 8",
		crSort: 8,
		role: "Mercenary & Warrior",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 153,
		initMod: 0,
		speed: 30,
		color: "#450a0a",
		summary: "Fallen oathbreaker paladin commanding Dreadful Aspect and dark smites.",
		actionsSummary: "Multiattack (3): Glaive (+7, 9 slashing) · Dreadful Aspect (DC 13 Wis Frightened) · Banishing Smite.",
		tags: [
			"paladin",
			"villain",
			"plate",
			"boss"
		]
	},
	{
		id: "npc-5e14-archmage",
		name: "Archmage",
		system: "5e-2014",
		sourceBook: "Monster Manual (2014) Appendix B",
		crOrLevel: "CR 12",
		crSort: 12,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 99,
		initMod: 2,
		speed: 30,
		color: "#312e81",
		summary: "18th-level master of the arcane arts warded with Stoneskin and Mind Blank.",
		actionsSummary: "Cone of Cold, Globe of Invulnerability, Teleport, Time Stop, Counterspell, Magic Resistance.",
		tags: [
			"wizard",
			"high-level",
			"arcane",
			"legendary"
		]
	},
	{
		id: "npc-5e14-warlord",
		name: "Warlord",
		system: "5e-2014",
		sourceBook: "Volo's Guide Appendix B",
		crOrLevel: "CR 12",
		crSort: 12,
		role: "Guard & Soldier",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 229,
		initMod: 3,
		speed: 30,
		color: "#7f1d1d",
		summary: "Legendary battle commander wielding greatsword fury and Legendary Actions.",
		actionsSummary: "Multiattack (2): Greatsword (+9, 12 slashing) · Command Ally & Frighten Foe Legendary Actions.",
		tags: [
			"commander",
			"boss",
			"fighter",
			"high-level"
		]
	},
	{
		id: "npc-pf2e-commoner",
		name: "Commoner / Villager",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature -1",
		crSort: -1,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 13,
		hpMax: 10,
		initMod: 2,
		speed: 25,
		color: "#64748b",
		summary: "Everyday farmer, merchant assistant, or town resident across the Inner Sea.",
		actionsSummary: "1-Action Fist (+4, 1d4+2 nonlethal) · Lore specialist for local town rumors.",
		tags: [
			"civilian",
			"town",
			"villager",
			"remaster"
		]
	},
	{
		id: "npc-pf2e-bartender",
		name: "Innkeeper / Bartender",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 0",
		crSort: 0,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 16,
		initMod: 5,
		speed: 25,
		color: "#a16207",
		summary: "Shrewd tavern host who knows every rumor, bounty notice, and shady regular.",
		actionsSummary: "1-Action Sap (+6, 1d6+2 nonlethal) · Pour a Drink (calms tense patrons).",
		tags: [
			"tavern",
			"social",
			"quest-giver",
			"urban"
		]
	},
	{
		id: "npc-pf2e-acolyte",
		name: "Acolyte of Nethys / Temple Cleric",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 1",
		crSort: 1,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 18,
		initMod: 7,
		speed: 25,
		color: "#ca8a04",
		summary: "Dedicated temple initiate offering Bless, Heal, and religious counsel.",
		actionsSummary: "Staff (+5, 1d4+1 bludgeoning) · Divine Spells: Heal, Bless, Vitality Lash.",
		tags: [
			"cleric",
			"temple",
			"healer",
			"divine"
		]
	},
	{
		id: "npc-pf2e-guard",
		name: "Guard / City Watch",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 1",
		crSort: 1,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 20,
		initMod: 7,
		speed: 25,
		color: "#2563eb",
		summary: "Absalom or Varisian patrol guard trained in nonlethal takedowns and Reactive Strike.",
		actionsSummary: "Halberd (+8, 1d10+3 piercing, reach) · Sap (+8, 1d6+3 nonlethal) · Reactive Strike.",
		tags: [
			"watch",
			"city",
			"soldier",
			"remaster"
		]
	},
	{
		id: "npc-pf2e-bandit",
		name: "Bandit / Highwayman",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 2",
		crSort: 2,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 30,
		initMod: 8,
		speed: 25,
		color: "#b45309",
		summary: "Roadside brigand who uses Demoralize and ambush tactics against merchants.",
		actionsSummary: "Hatchet (+10, 1d6+4 slashing) · Sling (+9, 1d6+2) · Ambush (+1d6 precision).",
		tags: [
			"outlaw",
			"road",
			"ambush",
			"brigand"
		]
	},
	{
		id: "npc-pf2e-burgler",
		name: "Burglar / Guild Thief",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 2",
		crSort: 2,
		role: "Criminal & Outlaw",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 19,
		hpMax: 28,
		initMod: 9,
		speed: 25,
		color: "#475569",
		summary: "Nimble second-story infiltrator skilled at traps, locks, and Sneak Attack.",
		actionsSummary: "Shortsword (+10, 1d6+3 piercing + 1d6 Sneak Attack) · Quick Escape.",
		tags: [
			"rogue",
			"stealth",
			"heist",
			"urban"
		]
	},
	{
		id: "npc-pf2e-merchant",
		name: "Merchant / Caravan Master",
		system: "pf2e",
		sourceBook: "PF2e Gamemastery Guide",
		crOrLevel: "Creature 2",
		crSort: 2,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 24,
		initMod: 7,
		speed: 25,
		color: "#0f766e",
		summary: "Savvy trader dealing in adventuring gear, magic trinkets, and trade charters.",
		actionsSummary: "Dagger (+7, 1d4+1 piercing) · Bargain Hunter & Mercantile Lore (+10).",
		tags: [
			"trader",
			"shop",
			"caravan",
			"social"
		]
	},
	{
		id: "npc-pf2e-tracker",
		name: "Tracker / Frontier Scout",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 2",
		crSort: 2,
		role: "Guild & Adventurer",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 32,
		initMod: 10,
		speed: 25,
		color: "#15803d",
		summary: "Wilderness ranger and bounty guide utilizing Hunt Prey and composite bow fire.",
		actionsSummary: "Composite Longbow (+10, 1d8+2 piercing) · Hatchet (+9) · Hunt Prey (+1d6 precision).",
		tags: [
			"ranger",
			"wilderness",
			"archer",
			"guide"
		]
	},
	{
		id: "npc-pf2e-ruffian",
		name: "Ruffian / Dockside Bruiser",
		system: "pf2e",
		sourceBook: "PF2e Gamemastery Guide",
		crOrLevel: "Creature 2",
		crSort: 2,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 34,
		initMod: 7,
		speed: 25,
		color: "#92400e",
		summary: "Tavern brawler and syndicate enforcer knocking targets off-guard with clubs.",
		actionsSummary: "Club (+10, 1d6+4 bludgeoning) · Brutal Shove & Sneak Attack (+1d6).",
		tags: [
			"enforcer",
			"thug",
			"urban",
			"brawler"
		]
	},
	{
		id: "npc-pf2e-noble-courtier",
		name: "Noble / Barrister",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 3",
		crSort: 3,
		role: "Noble & Civilian",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 40,
		initMod: 10,
		speed: 25,
		color: "#7c3aed",
		summary: "Influential aristocrat or legal advocate adept at society intrigue and dueling.",
		actionsSummary: "Rapier (+10, 1d6+3 piercing, deadly d8) · Scathing Rebuke (2-Action Demoralize).",
		tags: [
			"aristocrat",
			"court",
			"patron",
			"intrigue"
		]
	},
	{
		id: "npc-pf2e-cult-leader",
		name: "Cult Leader / Zealot",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 3",
		crSort: 3,
		role: "Clergy & Cult",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 44,
		initMod: 9,
		speed: 25,
		color: "#991b1b",
		summary: "Fanatical cell priest channeling Harm, Bane, and sacrificial blades.",
		actionsSummary: "Dagger (+10, 1d4+4) · 2nd-rank Divine Spells: Harm, Fear, Spiritual Armament.",
		tags: [
			"cult",
			"cleric",
			"leader",
			"dark"
		]
	},
	{
		id: "npc-pf2e-hedge-mage",
		name: "Adept / Battle Mage",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 3",
		crSort: 3,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 36,
		initMod: 8,
		speed: 25,
		color: "#6366f1",
		summary: "Guild arcanist or academy graduate tossing Force Barrage and Fireball.",
		actionsSummary: "Staff (+8, 1d4+2) · Arcane Spells: Force Barrage, Blur, Floating Flame, Electric Arc.",
		tags: [
			"wizard",
			"arcane",
			"academy",
			"caster"
		]
	},
	{
		id: "npc-pf2e-pathfinder-agent",
		name: "Pathfinder Field Agent",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 4",
		crSort: 4,
		role: "Guild & Adventurer",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 21,
		hpMax: 58,
		initMod: 11,
		speed: 25,
		color: "#0284c7",
		summary: "Wayfinder-carrying explorer of the Pathfinder Society ready for ancient ruins.",
		actionsSummary: "Shortsword (+12, 1d6+5 piercing) · Shortbow (+12) · Recall Knowledge Master.",
		tags: [
			"explorer",
			"pathfinder",
			"ally",
			"adventurer"
		]
	},
	{
		id: "npc-pf2e-mercenary-captain",
		name: "Mercenary Captain / Guard Captain",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 5",
		crSort: 5,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 23,
		hpMax: 78,
		initMod: 13,
		speed: 25,
		color: "#1d4ed8",
		summary: "Armored watch commander coordinating allies with Tactical Command and Shield Block.",
		actionsSummary: "Longsword (+15, 1d8+7 slashing) · Shield Block · Tactical Command (grant ally Stride/Strike).",
		tags: [
			"commander",
			"fighter",
			"watch",
			"mercenary"
		]
	},
	{
		id: "npc-pf2e-pirate-captain",
		name: "Pirate Captain",
		system: "pf2e",
		sourceBook: "PF2e Gamemastery Guide",
		crOrLevel: "Creature 5",
		crSort: 5,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 22,
		hpMax: 75,
		initMod: 13,
		speed: 25,
		color: "#0f766e",
		summary: "Swashbuckling corsair commander swinging from rigging with cutlass and pistol.",
		actionsSummary: "Cutlass (+15, 1d6+7 slashing) · Flintlock Pistol (+14, fatal d8) · Opportune Riposte.",
		tags: [
			"pirate",
			"nautical",
			"swashbuckler",
			"boss"
		]
	},
	{
		id: "npc-pf2e-druid-warden",
		name: "Grove Warden (Druid)",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 5",
		crSort: 5,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 21,
		hpMax: 70,
		initMod: 14,
		speed: 25,
		color: "#16a34a",
		summary: "Primal guardian wielding Lightning Bolt, Heal, and Untamed Form.",
		actionsSummary: "Quarterstaff (+12, 1d8+4) · 3rd-rank Primal Spells: Lightning Bolt, Wall of Thorns, Heal.",
		tags: [
			"druid",
			"primal",
			"forest",
			"caster"
		]
	},
	{
		id: "npc-pf2e-high-priest",
		name: "High Priest / Cloistered Cleric",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 6",
		crSort: 6,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 22,
		hpMax: 84,
		initMod: 15,
		speed: 25,
		color: "#eab308",
		summary: "Senior divine conduit supporting parties with 3-action Heal bursts and Holy Light.",
		actionsSummary: "Mace (+13, 1d6+4) · 3rd-rank Divine Spells: Heal (x4), Heroism, Holy Light, Cleanse Affliction.",
		tags: [
			"cleric",
			"healer",
			"cathedral",
			"divine"
		]
	},
	{
		id: "npc-pf2e-palace-knight",
		name: "Palace Knight / Champion",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 6",
		crSort: 6,
		role: "Guard & Soldier",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 25,
		hpMax: 95,
		initMod: 13,
		speed: 20,
		color: "#1e40af",
		summary: "Full-plate champion protecting innocent wards with Retributive Strike and Lay on Hands.",
		actionsSummary: "Bastard Sword (+17, 1d8+9 slashing) · Retributive Strike Reaction · Lay on Hands.",
		tags: [
			"champion",
			"paladin",
			"plate",
			"protector"
		]
	},
	{
		id: "npc-pf2e-alchemist-bomber",
		name: "Guild Alchemist",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 6",
		crSort: 6,
		role: "Guild & Adventurer",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 23,
		hpMax: 86,
		initMod: 13,
		speed: 25,
		color: "#059669",
		summary: "Volatile concoctions specialist hurling Alchemist’s Fire and Bottled Lightning.",
		actionsSummary: "Moderate Alchemist’s Fire (+16, 2d8 fire + 2 persistent + 2 splash) · Elixir of Life.",
		tags: [
			"alchemist",
			"bombs",
			"guild",
			"crafter"
		]
	},
	{
		id: "npc-pf2e-assassin",
		name: "Red Mantis / Guild Assassin",
		system: "pf2e",
		sourceBook: "PF2e Gamemastery Guide",
		crOrLevel: "Creature 8",
		crSort: 8,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 27,
		hpMax: 130,
		initMod: 18,
		speed: 30,
		color: "#1e1b4b",
		summary: "Master contract killer striking off-guard targets with Mark for Death and venom.",
		actionsSummary: "Sawtooth Saber (+20, 2d6+8 slashing + 2d6 Sneak Attack + Scorpion Venom) · Mark for Death.",
		tags: [
			"rogue",
			"assassin",
			"poison",
			"boss"
		]
	},
	{
		id: "npc-pf2e-battle-mage",
		name: "Arcane Evoker / Magister",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 8",
		crSort: 8,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 25,
		hpMax: 118,
		initMod: 16,
		speed: 25,
		color: "#4f46e5",
		summary: "High-ranking arcane magister commanding Fireball, Wall of Force, and Translocate.",
		actionsSummary: "4th-rank Arcane Spells (DC 26): Fireball, Fly, Translocate, Vision of Death, Shield.",
		tags: [
			"wizard",
			"arcane",
			"magister",
			"boss"
		]
	},
	{
		id: "npc-pf2e-hellknight-signifer",
		name: "Hellknight Paravicar / Armiger",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 9",
		crSort: 9,
		role: "Mercenary & Warrior",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 29,
		hpMax: 155,
		initMod: 18,
		speed: 25,
		color: "#450a0a",
		summary: "Iron-clad enforcer of Chelish order wielding a flail and ruthless intimidating aura.",
		actionsSummary: "War Flail (+21, 2d10+11 bludgeoning) · Hellknight’s Glare · Reactive Strike.",
		tags: [
			"hellknight",
			"plate",
			"boss",
			"cheliax"
		]
	},
	{
		id: "npc-pf2e-archmage",
		name: "Archmage / Nexian Savant",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 14",
		crSort: 14,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 34,
		hpMax: 215,
		initMod: 25,
		speed: 25,
		color: "#312e81",
		summary: "Pinnacle arcane scholar wielding Chain Lightning, Disintegrate, and Contingency.",
		actionsSummary: "7th-rank Arcane Spells (DC 35): Chain Lightning, Disintegrate, Prismatic Spray, Teleport.",
		tags: [
			"wizard",
			"high-level",
			"arcane",
			"legendary"
		]
	},
	{
		id: "npc-pf2e-general",
		name: "Field Marshal / Warlord",
		system: "pf2e",
		sourceBook: "PF2e NPC Core (Remaster)",
		crOrLevel: "Creature 12",
		crSort: 12,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 33,
		hpMax: 215,
		initMod: 23,
		speed: 25,
		color: "#1e3a8a",
		summary: "Master battlefield strategist leading elite regiments with decisive greatsword strikes.",
		actionsSummary: "Greatsword (+26, 2d12+14 slashing) · Commanding Cry (allies gain +1 status to attack).",
		tags: [
			"commander",
			"fighter",
			"high-level",
			"boss"
		]
	},
	{
		id: "npc-pf1e-commoner",
		name: "Villager / Barmaid (Commoner 1)",
		system: "pf1e",
		sourceBook: "PF1e GameMastery Guide",
		crOrLevel: "CR 1/3",
		crSort: .33,
		role: "Noble & Civilian",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 10,
		hpMax: 4,
		initMod: 0,
		speed: 30,
		color: "#64748b",
		summary: "Everyday Sandpoint or Magnimar resident tending shops, farms, and taverns.",
		actionsSummary: "Club (+0, 1d6) · Profession (+6) & local rumors.",
		tags: [
			"civilian",
			"town",
			"villager",
			"varisia"
		]
	},
	{
		id: "npc-pf1e-watch-officer",
		name: "City Watch Guard (Warrior 2)",
		system: "pf1e",
		sourceBook: "PF1e GameMastery Guide",
		crOrLevel: "CR 1/2",
		crSort: .5,
		role: "Guard & Soldier",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 15,
		initMod: 1,
		speed: 30,
		color: "#2563eb",
		summary: "Trained municipal guard armed with halberd, sap, and signal whistle.",
		actionsSummary: "Halberd (+4, 1d10+1) or Sap (+4, 1d6+1 nonlethal) · Heavy Crossbow (+3, 1d10).",
		tags: [
			"watch",
			"city",
			"patrol",
			"soldier"
		]
	},
	{
		id: "npc-pf1e-bandit",
		name: "Highwayman (Rogue 1 / Warrior 1)",
		system: "pf1e",
		sourceBook: "PF1e GameMastery Guide",
		crOrLevel: "CR 1",
		crSort: 1,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 13,
		initMod: 3,
		speed: 30,
		color: "#b45309",
		summary: "Roadside brigand ambushing Varisian caravans with shortbow and shortsword.",
		actionsSummary: "Shortsword (+4, 1d6+1 + 1d6 Sneak Attack) · Shortbow (+4, 1d6).",
		tags: [
			"outlaw",
			"road",
			"ambush",
			"brigand"
		]
	},
	{
		id: "npc-pf1e-acolyte",
		name: "Village Acolyte (Cleric 2)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 1",
		crSort: 1,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 14,
		hpMax: 15,
		initMod: 0,
		speed: 30,
		color: "#ca8a04",
		summary: "Devoted shrine priest channeling positive energy and Bless for weary travelers.",
		actionsSummary: "Heavy Mace (+2, 1d8+1) · Channel Energy (1d6) · Cure Light Wounds, Bless, Shield of Faith.",
		tags: [
			"cleric",
			"healer",
			"temple",
			"divine"
		]
	},
	{
		id: "npc-pf1e-cutpurse",
		name: "Street Cutpurse (Rogue 2)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 1",
		crSort: 1,
		role: "Criminal & Outlaw",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 13,
		initMod: 3,
		speed: 30,
		color: "#475569",
		summary: "Quick-fingered alley thief and guild lookout with Evasion and Sneak Attack.",
		actionsSummary: "Dagger (+4, 1d4+1 + 1d6 Sneak Attack) · Sleight of Hand (+8).",
		tags: [
			"rogue",
			"thief",
			"urban",
			"stealth"
		]
	},
	{
		id: "npc-pf1e-noble-aristocrat",
		name: "Noble Scion (Aristocrat 3)",
		system: "pf1e",
		sourceBook: "PF1e GameMastery Guide",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Noble & Civilian",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 14,
		hpMax: 19,
		initMod: 1,
		speed: 30,
		color: "#7c3aed",
		summary: "Magnimar or Korvosan patrician skilled in Diplomacy, Knowledge (Nobility), and fencing.",
		actionsSummary: "Masterwork Rapier (+4, 1d6+1, 18–20/x2) · Diplomacy (+10).",
		tags: [
			"aristocrat",
			"court",
			"patron",
			"social"
		]
	},
	{
		id: "npc-pf1e-cultist-priest",
		name: "Dark Cultist (Cleric 3)",
		system: "pf1e",
		sourceBook: "PF1e Villain Codex",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Clergy & Cult",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 24,
		initMod: 1,
		speed: 30,
		color: "#991b1b",
		summary: "Secret devotee of Lissala, Lamashtu, or Norgorber channeling negative energy.",
		actionsSummary: "Morningstar (+4, 1d8+2) · Channel Negative Energy (2d6 DC 13) · Hold Person, Bane.",
		tags: [
			"cult",
			"cleric",
			"dark",
			"villain"
		]
	},
	{
		id: "npc-pf1e-frontier-scout",
		name: "Frontier Tracker (Ranger 3)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 2",
		crSort: 2,
		role: "Guild & Adventurer",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 25,
		initMod: 3,
		speed: 30,
		color: "#15803d",
		summary: "Experienced wilderness scout firing Rapid Shot volleys from dense cover.",
		actionsSummary: "Composite Longbow (+7, 1d8+2; Rapid Shot +5/+5) · Longsword (+5, 1d8+2).",
		tags: [
			"ranger",
			"wilderness",
			"archer",
			"tracker"
		]
	},
	{
		id: "npc-pf1e-hedge-wizard",
		name: "Battle Evoker (Wizard 4)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 15,
		hpMax: 22,
		initMod: 5,
		speed: 30,
		color: "#6366f1",
		summary: "Trained academic spellcaster backing squads with Scorching Ray and Glitterdust.",
		actionsSummary: "Scorching Ray (+4 touch, 4d6 fire) · Magic Missile, Glitterdust, Mage Armor, Mirror Image.",
		tags: [
			"wizard",
			"arcane",
			"evoker",
			"caster"
		]
	},
	{
		id: "npc-pf1e-tavern-bard",
		name: "Chronicler Bard (Bard 4)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Guild & Adventurer",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 26,
		initMod: 2,
		speed: 30,
		color: "#db2777",
		summary: "Inspiring minstrel and Pathfinder lorekeeper bolstering allies with Inspire Courage.",
		actionsSummary: "Rapier (+6, 1d6+1) · Inspire Courage (+1 atk/dmg) · Grease, Heroism, Cure Moderate Wounds.",
		tags: [
			"bard",
			"tavern",
			"ally",
			"social"
		]
	},
	{
		id: "npc-pf1e-mercenary-veteran",
		name: "Mercenary Fighter (Fighter 4)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 3",
		crSort: 3,
		role: "Mercenary & Warrior",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 19,
		hpMax: 38,
		initMod: 1,
		speed: 20,
		color: "#334155",
		summary: "Disciplined sellsword specializing in Power Attack, Cleave, and shield defense.",
		actionsSummary: "Masterwork Longsword (+9, 1d8+6) · Heavy Steel Shield · Power Attack.",
		tags: [
			"fighter",
			"mercenary",
			"soldier",
			"melee"
		]
	},
	{
		id: "npc-pf1e-pathfinder-venture-agent",
		name: "Pathfinder Society Agent (Rogue 3 / Fighter 2)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 4",
		crSort: 4,
		role: "Guild & Adventurer",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 39,
		initMod: 4,
		speed: 30,
		color: "#0284c7",
		summary: "Heidmarch Manor field operative equipped with a Wayfinder and relic-hunting expertise.",
		actionsSummary: "Masterwork Rapier (+8, 1d6+3 + 2d6 Sneak Attack) · Light Crossbow (+8, 1d8).",
		tags: [
			"pathfinder",
			"magnimar",
			"explorer",
			"ally"
		]
	},
	{
		id: "npc-pf1e-berserker",
		name: "Shoanti / Ulfen Raider (Barbarian 5)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 4",
		crSort: 4,
		role: "Mercenary & Warrior",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 16,
		hpMax: 58,
		initMod: 2,
		speed: 40,
		color: "#dc2626",
		summary: "Raging northern berserker smashing shields with a masterwork earth breaker.",
		actionsSummary: "Raging Earth Breaker (+11, 2d6+9) · Power Attack · Improved Uncanny Dodge.",
		tags: [
			"barbarian",
			"raider",
			"varisia",
			"brute"
		]
	},
	{
		id: "npc-pf1e-pirate-captain",
		name: "Free Captain (Swashbuckler / Rogue 6)",
		system: "pf1e",
		sourceBook: "PF1e GameMastery Guide",
		crOrLevel: "CR 5",
		crSort: 5,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 19,
		hpMax: 51,
		initMod: 4,
		speed: 30,
		color: "#0f766e",
		summary: "Daring Shackles corsair commanding cutthroat crews across the Inner Sea.",
		actionsSummary: "+1 Cutlass (+10/+5, 1d6+4) · Pistol (+9 touch, 1d8) · Sneak Attack (+3d6).",
		tags: [
			"pirate",
			"nautical",
			"boss",
			"swashbuckler"
		]
	},
	{
		id: "npc-pf1e-druid-warden",
		name: "Green Faith Druid (Druid 6)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 5",
		crSort: 5,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 17,
		hpMax: 48,
		initMod: 1,
		speed: 30,
		color: "#16a34a",
		summary: "Wild-shaping woodland warden commanding Call Lightning and Entangle.",
		actionsSummary: "Scimitar (+7, 1d6+2) · Call Lightning (3d6), Entangle, Barkskin, Wild Shape (2/day).",
		tags: [
			"druid",
			"nature",
			"forest",
			"caster"
		]
	},
	{
		id: "npc-pf1e-knight-paladin",
		name: "Crusader Knight (Paladin 6)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 5",
		crSort: 5,
		role: "Guard & Soldier",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 21,
		hpMax: 58,
		initMod: 0,
		speed: 20,
		color: "#1e40af",
		summary: "Iomedaean or Mendevian knight wielding Smite Evil and Aura of Courage.",
		actionsSummary: "+1 Longsword (+11/+6, 1d8+5) · Smite Evil (2/day) · Lay on Hands (3d6).",
		tags: [
			"paladin",
			"plate",
			"knight",
			"divine"
		]
	},
	{
		id: "npc-pf1e-alchemist",
		name: "Mad Bomber (Alchemist 6)",
		system: "pf1e",
		sourceBook: "PF1e Villain Codex",
		crOrLevel: "CR 5",
		crSort: 5,
		role: "Guild & Adventurer",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 46,
		initMod: 3,
		speed: 30,
		color: "#059669",
		summary: "Mutagen-enhanced alchemist pelting foes with Frost and Fire Bombs.",
		actionsSummary: "Bomb (+9 touch, 3d6+4 fire + splash) · Dexterity Mutagen · Haste, Invisibility extracts.",
		tags: [
			"alchemist",
			"bombs",
			"villain",
			"crafter"
		]
	},
	{
		id: "npc-pf1e-inquisitor",
		name: "Temple Inquisitor (Inquisitor 7)",
		system: "pf1e",
		sourceBook: "PF1e Villain Codex",
		crOrLevel: "CR 6",
		crSort: 6,
		role: "Clergy & Cult",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 19,
		hpMax: 56,
		initMod: 6,
		speed: 30,
		color: "#7e22ce",
		summary: "Relentless heretic-hunter activating Bane weapons and Judgments.",
		actionsSummary: "+1 Heavy Flail (+10/+5, 1d10+5 + 2d6 Bane) · Judgment (3/day) · Invisibility, See Invisibility.",
		tags: [
			"inquisitor",
			"divine",
			"hunter",
			"boss"
		]
	},
	{
		id: "npc-pf1e-gladiator-champion",
		name: "Arena Champion (Fighter 8)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 7",
		crSort: 7,
		role: "Mercenary & Warrior",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 21,
		hpMax: 84,
		initMod: 2,
		speed: 30,
		color: "#b91c1c",
		summary: "Crowd-favorite gladiator combining Weapon Specialization with Dazzling Display.",
		actionsSummary: "+1 Trident (+14/+9, 1d8+8) · Dazzling Display (AoE Intimidate) · Vital Strike.",
		tags: [
			"gladiator",
			"fighter",
			"arena",
			"boss"
		]
	},
	{
		id: "npc-pf1e-high-priest",
		name: "Cathedral High Priest (Cleric 9)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 8",
		crSort: 8,
		role: "Clergy & Cult",
		disposition: "Friendly",
		size: "Medium",
		sizeSquares: 1,
		ac: 20,
		hpMax: 72,
		initMod: 1,
		speed: 20,
		color: "#eab308",
		summary: "Senior temple hierarch able to cast Flame Strike, Raise Dead, and Restoration.",
		actionsSummary: "+1 Heavy Mace (+9/+4, 1d8+3) · Channel Energy (5d6) · Flame Strike, Freedom of Movement, Heal.",
		tags: [
			"cleric",
			"healer",
			"cathedral",
			"high-level"
		]
	},
	{
		id: "npc-pf1e-assassin",
		name: "Guild Assassin (Rogue 5 / Assassin 4)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 8",
		crSort: 8,
		role: "Criminal & Outlaw",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 21,
		hpMax: 66,
		initMod: 8,
		speed: 30,
		color: "#1e1b4b",
		summary: "Master shadow killer delivering Death Attacks and black adder venom.",
		actionsSummary: "+1 Shortsword (+12/+7, 1d6+3 + 5d6 Sneak Attack) · Death Attack (DC 17 Fort) · Hide in Plain Sight.",
		tags: [
			"assassin",
			"rogue",
			"poison",
			"boss"
		]
	},
	{
		id: "npc-pf1e-hellknight-commander",
		name: "Hellknight Commander (Fighter 6 / Hellknight 4)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 9",
		crSort: 9,
		role: "Guard & Soldier",
		disposition: "Hostile",
		size: "Medium",
		sizeSquares: 1,
		ac: 25,
		hpMax: 105,
		initMod: 2,
		speed: 30,
		color: "#450a0a",
		summary: "Disciplined Hellknight officer encased in spiked plate and enforcing Smite Chaos.",
		actionsSummary: "+1 Flaming Greatsword (+16/+11, 2d6+9 + 1d6 fire) · Smite Chaos (2/day) · Intimidate (+16).",
		tags: [
			"hellknight",
			"plate",
			"commander",
			"boss"
		]
	},
	{
		id: "npc-pf1e-court-mage",
		name: "Guild Magister (Wizard 10)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 9",
		crSort: 9,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 18,
		hpMax: 62,
		initMod: 6,
		speed: 30,
		color: "#4f46e5",
		summary: "High-ranking evoker or Thassilonian specialist commanding Cone of Cold and Teleport.",
		actionsSummary: "5th-level Arcane Spells (DC 20): Cone of Cold, Cloudkill, Wall of Force, Fireball, Fly, Haste.",
		tags: [
			"wizard",
			"arcane",
			"magister",
			"boss"
		]
	},
	{
		id: "npc-pf1e-archmage",
		name: "Archmage / Runelord Scholar (Wizard 15)",
		system: "pf1e",
		sourceBook: "PF1e NPC Codex",
		crOrLevel: "CR 14",
		crSort: 14,
		role: "Spellcaster",
		disposition: "Neutral",
		size: "Medium",
		sizeSquares: 1,
		ac: 23,
		hpMax: 112,
		initMod: 8,
		speed: 30,
		color: "#312e81",
		summary: "Towering arcane master bending battlefields with Prismatic Spray and Mind Blank.",
		actionsSummary: "8th-level Arcane Spells (DC 24): Horrid Wilting, Prismatic Spray, Chain Lightning, Greater Teleport.",
		tags: [
			"wizard",
			"high-level",
			"arcane",
			"legendary"
		]
	}
];
// src/engine/npcCodex.ts
function getNpcBooksForSystem(entries, system = "all") {
	const books = /* @__PURE__ */ new Set();
	for (const entry of entries) if (system === "all" || entry.system === system) books.add(entry.sourceBook);
	return Array.from(books).sort((a, b) => a.localeCompare(b));
}
function getNpcRoles(entries) {
	const roles = /* @__PURE__ */ new Set();
	for (const entry of entries) roles.add(entry.role);
	return Array.from(roles).sort((a, b) => a.localeCompare(b));
}
function searchNpcCodex(entries, filter = {}) {
	const query = (filter.query ?? "").trim().toLowerCase();
	const system = filter.system ?? "all";
	const sourceBook = filter.sourceBook ?? "all";
	const role = filter.role ?? "all";
	return entries.filter((entry) => {
		if (system !== "all" && entry.system !== system) return false;
		if (sourceBook !== "all" && entry.sourceBook !== sourceBook) return false;
		if (role !== "all" && entry.role !== role) return false;
		if (query) {
			if (![
				entry.name,
				entry.sourceBook,
				entry.role,
				entry.disposition,
				entry.crOrLevel,
				entry.summary,
				entry.actionsSummary,
				...entry.tags
			].join(" ").toLowerCase().includes(query)) return false;
		}
		return true;
	}).sort((a, b) => {
		if (query) {
			const aName = a.name.toLowerCase();
			const bName = b.name.toLowerCase();
			const aRank = aName === query ? 0 : aName.startsWith(query) ? 1 : aName.includes(query) ? 2 : 3;
			const bRank = bName === query ? 0 : bName.startsWith(query) ? 1 : bName.includes(query) ? 2 : 3;
			if (aRank !== bRank) return aRank - bRank;
		}
		if (a.crSort !== b.crSort) return a.crSort - b.crSort;
		return a.name.localeCompare(b.name);
	});
}
/**
* Converts an NPC Codex entry into a StagedMonsterEntry (`entryKind: 'npc'`)
* so NPCs seamlessly work with On Deck staging, Map Editor, and Combat Table placement.
*/
function toStagedNpc(entry, quantity = 1) {
	return {
		monsterId: entry.id,
		name: entry.name,
		system: entry.system,
		sourceBook: entry.sourceBook,
		crOrLevel: entry.crOrLevel,
		creatureType: "Humanoid",
		entryKind: "npc",
		npcRole: entry.role,
		size: entry.size,
		sizeSquares: entry.sizeSquares,
		ac: entry.ac,
		hpMax: entry.hpMax,
		initMod: entry.initMod,
		speed: typeof entry.speed === "number" ? `${entry.speed} ft.` : entry.speed,
		color: entry.color,
		summary: entry.summary,
		actionsSummary: entry.actionsSummary,
		quantity: Math.max(1, Math.round(quantity))
	};
}
// src/components/NpcCodexSearchPanel.tsx
var EDITION_OPTIONS = [
	{
		value: "all",
		label: "All Editions (4)"
	},
	{
		value: "5e-2024",
		label: SYSTEM_LABELS["5e-2024"]
	},
	{
		value: "5e-2014",
		label: SYSTEM_LABELS["5e-2014"]
	},
	{
		value: "pf2e",
		label: SYSTEM_LABELS.pf2e
	},
	{
		value: "pf1e",
		label: SYSTEM_LABELS.pf1e
	}
];
var NpcCodexSearchPanel = ({ defaultSystem, campaignName, onDeckMonsters, onStageNpc, onPlaceNpcNow, mode = "embedded", onClose }) => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [systemFilter, setSystemFilter] = (0, import_react.useState)(defaultSystem);
	const [sourceBookFilter, setSourceBookFilter] = (0, import_react.useState)("all");
	const [roleFilter, setRoleFilter] = (0, import_react.useState)("all");
	const [expandedId, setExpandedId] = (0, import_react.useState)(null);
	const [recentAction, setRecentAction] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setSystemFilter(defaultSystem);
		setSourceBookFilter("all");
	}, [defaultSystem]);
	const availableBooks = (0, import_react.useMemo)(() => getNpcBooksForSystem(NPC_CODEX, systemFilter), [systemFilter]);
	const npcRoles = (0, import_react.useMemo)(() => getNpcRoles(NPC_CODEX), []);
	(0, import_react.useEffect)(() => {
		if (sourceBookFilter !== "all" && !availableBooks.includes(sourceBookFilter)) setSourceBookFilter("all");
	}, [availableBooks, sourceBookFilter]);
	const results = (0, import_react.useMemo)(() => searchNpcCodex(NPC_CODEX, {
		query,
		system: systemFilter,
		sourceBook: sourceBookFilter,
		role: roleFilter
	}), [
		query,
		systemFilter,
		sourceBookFilter,
		roleFilter
	]);
	const stagedQtyById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const item of onDeckMonsters) map.set(item.monsterId, item.quantity);
		return map;
	}, [onDeckMonsters]);
	function flashFeedback(msg) {
		setRecentAction(msg);
		window.setTimeout(() => {
			setRecentAction((curr) => curr === msg ? "" : curr);
		}, 2800);
	}
	function handleStage(entry) {
		onStageNpc(toStagedNpc(entry, 1));
		flashFeedback(`Added NPC ${entry.name} to On Deck`);
	}
	function handlePlace(entry) {
		if (!onPlaceNpcNow) return;
		onPlaceNpcNow(toStagedNpc(entry, 1));
		flashFeedback(`Placed NPC ${entry.name} onto battlemap`);
	}
	const panelBody = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col h-full min-h-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: [
							"DM NPC Roster · ",
							NPC_CODEX.length,
							" official NPCs across",
							" ",
							getNpcBooksForSystem(NPC_CODEX, "all").length,
							" source books"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate",
						children: ["NPC Codex", campaignName ? ` · ${campaignName}` : ""]
					})]
				}), mode === "modal" && onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close NPC Codex",
					onClick: onClose,
					className: "w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-3 space-y-2.5 border-b border-slate-200 dark:border-slate-800",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							"aria-label": "Search NPC Codex",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search NPCs by name, role, CR/level, source book, or ability...",
							className: "w-full min-h-[42px] sm:min-h-[38px] pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Filter NPCs by Edition"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "NPC Codex Edition",
									value: systemFilter,
									onChange: (e) => setSystemFilter(e.target.value),
									className: "w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: EDITION_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: opt.value,
										children: opt.label
									}, opt.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Filter by NPC Source Book"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "NPC Source Book",
									value: sourceBookFilter,
									onChange: (e) => setSourceBookFilter(e.target.value),
									className: "w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "all",
										children: [
											"All NPC Books (",
											availableBooks.length,
											")"
										]
									}), availableBooks.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: book,
										children: book
									}, book))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Filter by NPC Role"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "NPC Role",
									value: roleFilter,
									onChange: (e) => setRoleFilter(e.target.value),
									className: "w-full min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All NPC Roles"
									}), npcRoles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: role,
										children: role
									}, role))]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular",
							children: [
								"Showing ",
								results.length,
								" matching",
								" ",
								results.length === 1 ? "NPC" : "NPCs"
							]
						}), recentAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							role: "status",
							className: "font-medium text-emerald-700 dark:text-emerald-400",
							children: recentAction
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 ${mode === "embedded" ? "max-h-[400px]" : "max-h-[58vh]"}`,
				children: results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-10 px-4 text-center space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-slate-700 dark:text-slate-300",
						children: "No NPCs matched your search."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setQuery("");
							setSystemFilter("all");
							setSourceBookFilter("all");
							setRoleFilter("all");
						},
						className: "min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
						children: "Show All Editions & NPC Books"
					})]
				}) : results.map((entry) => {
					const onDeckQty = stagedQtyById.get(entry.id) ?? 0;
					const isExpanded = expandedId === entry.id;
					const dispositionClass = entry.disposition === "Friendly" ? "text-emerald-700 dark:text-emerald-400" : entry.disposition === "Hostile" ? "text-rose-700 dark:text-rose-400" : "text-slate-600 dark:text-slate-400";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 px-1 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "w-2.5 h-2.5 rounded-full shrink-0",
											style: { backgroundColor: entry.color }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setExpandedId((curr) => curr === entry.id ? null : entry.id),
											"aria-expanded": isExpanded,
											className: "font-semibold text-sm text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 text-left truncate inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: entry.name
											}), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
										}),
										onDeckQty > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400 shrink-0",
											children: [
												"· ",
												onDeckQty,
												" on deck"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-semibold text-slate-700 dark:text-slate-300",
											children: entry.crOrLevel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.role }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-medium ${dispositionClass}`,
											children: entry.disposition
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular",
											children: [
												"AC ",
												entry.ac,
												" / HP ",
												entry.hpMax,
												" / Init",
												" ",
												entry.initMod >= 0 ? `+${entry.initMod}` : entry.initMod
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											SYSTEM_SHORT_LABELS[entry.system],
											" · ",
											entry.sourceBook
										] })
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleStage(entry),
									"aria-label": `Add NPC ${entry.name} to On Deck`,
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "On Deck"]
								}), onPlaceNpcNow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handlePlace(entry),
									"aria-label": `Place NPC ${entry.name} on Map`,
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-semibold whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), "Place Now"]
								})]
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pl-4.5 text-xs text-slate-600 dark:text-slate-300 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: entry.summary }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono-tabular text-[11px] text-slate-700 dark:text-slate-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Actions & Traits:" }),
										" ",
										entry.actionsSummary
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										"Speed",
										" ",
										typeof entry.speed === "number" ? `${entry.speed} ft.` : entry.speed,
										" ",
										"· Footprint",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular",
											children: [
												entry.sizeSquares,
												"×",
												entry.sizeSquares,
												" sq"
											]
										}),
										" ",
										"· Source: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3 h-3 inline -mt-0.5" }),
										" ",
										entry.sourceBook
									]
								})
							]
						})]
					}, entry.id);
				})
			})
		]
	});
	if (mode === "modal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "DM NPC Codex Search",
		className: "fixed inset-0 z-50 bg-[#1A1820] backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: (e) => {
			if (e.target === e.currentTarget && onClose) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 max-h-[90dvh] flex flex-col",
			children: [panelBody, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 text-sky-700 dark:text-sky-400" }), "Stage allies, town guards, or villains On Deck or drop them directly onto the map."]
				}), onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-800 text-xs font-medium whitespace-nowrap",
					children: "Done"
				})]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4",
		children: panelBody
	});
};
// src/components/MapBackgroundAlignModal.tsx
var GRID_LINE_STYLES = {
	gold: {
		line: "rgba(229, 184, 91, 0.58)",
		border: "#E8B95C",
		label: "Gold"
	},
	light: {
		line: "rgba(248, 250, 252, 0.58)",
		border: "#F8FAFC",
		label: "White"
	},
	dark: {
		line: "rgba(15, 23, 42, 0.62)",
		border: "#0F172A",
		label: "Dark"
	}
};
var SCALE_PRESETS = [
	.5,
	.75,
	1,
	1.25,
	1.5,
	2
];
var MapBackgroundAlignModal = ({ imageUrl, fileName, fileType = "image", imageWidth, imageHeight, initialGridCols, initialGridRows, initialFit = "contain", initialOpacity = .85, initialOffsetX = 0, initialOffsetY = 0, initialScale = 1, initialCustomGrids = [], pdfPageCount = 0, pdfPageNumber = 1, pdfLoading = false, onChangePdfPage, onCancel, onApply }) => {
	const canvasRef = (0, import_react.useRef)(null);
	const previewWrapRef = (0, import_react.useRef)(null);
	const dragRef = (0, import_react.useRef)(null);
	const activePointersRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const pinchAlignRef = (0, import_react.useRef)(null);
	const [imgEl, setImgEl] = (0, import_react.useState)(null);
	const [naturalSize, setNaturalSize] = (0, import_react.useState)({
		w: Math.max(1, imageWidth),
		h: Math.max(1, imageHeight)
	});
	const [previewWidth, setPreviewWidth] = (0, import_react.useState)(640);
	const [gridCols, setGridCols] = (0, import_react.useState)(Math.max(8, Math.min(36, Math.round(initialGridCols))));
	const [gridRows, setGridRows] = (0, import_react.useState)(Math.max(8, Math.min(30, Math.round(initialGridRows))));
	const [fit, setFit] = (0, import_react.useState)(initialFit);
	const [opacity, setOpacity] = (0, import_react.useState)(initialOpacity);
	const [offsetX, setOffsetX] = (0, import_react.useState)(initialOffsetX);
	const [offsetY, setOffsetY] = (0, import_react.useState)(initialOffsetY);
	const [scale, setScale] = (0, import_react.useState)(clampBackgroundScale(initialScale));
	const [scaleInput, setScaleInput] = (0, import_react.useState)(String(Math.round(clampBackgroundScale(initialScale) * 100)));
	const [autoCoverGrid, setAutoCoverGrid] = (0, import_react.useState)(true);
	const [nudgeStep, setNudgeStep] = (0, import_react.useState)(.1);
	const [gridTheme, setGridTheme] = (0, import_react.useState)("gold");
	const [activeTab, setActiveTab] = (0, import_react.useState)("image");
	const [customGrids, setCustomGrids] = (0, import_react.useState)(() => initialCustomGrids.map((g) => ({ ...g })));
	const [selectedGridId, setSelectedGridId] = (0, import_react.useState)(initialCustomGrids[0]?.id ?? null);
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const [hoverCursor, setHoverCursor] = (0, import_react.useState)("cursor-grab");
	const [autoAdjustNotice, setAutoAdjustNotice] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setScaleInput(String(Math.round(scale * 100)));
	}, [scale]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const img = new Image();
		img.onload = () => {
			if (cancelled) return;
			setImgEl(img);
			const w = img.naturalWidth || imageWidth || 1024;
			const h = img.naturalHeight || imageHeight || 768;
			setNaturalSize({
				w,
				h
			});
		};
		img.src = imageUrl;
		return () => {
			cancelled = true;
		};
	}, [
		imageUrl,
		imageWidth,
		imageHeight
	]);
	(0, import_react.useEffect)(() => {
		const el = previewWrapRef.current;
		if (!el) return;
		const update = () => {
			if (el.clientWidth > 0) setPreviewWidth(el.clientWidth);
		};
		update();
		if (typeof ResizeObserver === "undefined") {
			window.addEventListener("resize", update);
			return () => window.removeEventListener("resize", update);
		}
		const observer = new ResizeObserver(update);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	function getPreviewMetrics() {
		const width = Math.max(280, previewWidth);
		const height = width < 480 ? 300 : 440;
		const availW = Math.max(120, width - 68);
		const availH = Math.max(120, height - 60);
		const cellPx = Math.min(availW / Math.max(1, gridCols), availH / Math.max(1, gridRows));
		const boardW = gridCols * cellPx;
		const boardH = gridRows * cellPx;
		return {
			width,
			height,
			cellPx,
			boardW,
			boardH,
			originX: (width - boardW) / 2,
			originY: (height - boardH) / 2
		};
	}
	function getImageDrawRectPx(boardW, boardH) {
		return computeBackgroundDrawRect(naturalSize.w, naturalSize.h, boardW, boardH, fit, {
			gridCols,
			gridRows,
			offsetX,
			offsetY,
			scale
		});
	}
	function hitTestImageCorner(boardX, boardY, boardW, boardH, radius = 14) {
		const rect = getImageDrawRectPx(boardW, boardH);
		const corners = [
			{
				id: "nw",
				x: rect.dx,
				y: rect.dy
			},
			{
				id: "ne",
				x: rect.dx + rect.dw,
				y: rect.dy
			},
			{
				id: "sw",
				x: rect.dx,
				y: rect.dy + rect.dh
			},
			{
				id: "se",
				x: rect.dx + rect.dw,
				y: rect.dy + rect.dh
			}
		];
		for (const c of corners) if (Math.hypot(boardX - c.x, boardY - c.y) <= radius) return {
			corner: c.id,
			rect
		};
		return null;
	}
	function applyAutoExpandIfNeeded(nextCols, nextRows, nextFit, nextOffsetX, nextOffsetY, nextScale) {
		if (!autoCoverGrid) return;
		const res = expandGridToCoverAlignedImage({
			imgW: naturalSize.w,
			imgH: naturalSize.h,
			gridCols: nextCols,
			gridRows: nextRows,
			fit: nextFit,
			offsetX: nextOffsetX,
			offsetY: nextOffsetY,
			scale: nextScale
		});
		if (res.adjusted) {
			setGridCols(res.gridCols);
			setGridRows(res.gridRows);
			setOffsetX(res.offsetX);
			setOffsetY(res.offsetY);
			setScale(clampBackgroundScale(res.scale));
			setFit(res.fit);
			setAutoAdjustNotice(`Grid self-adjusted to ${res.gridCols}×${res.gridRows} to cover the full image.`);
		}
	}
	function handleAutoFitWholeImage() {
		const auto = computeAutoGridForImage(naturalSize.w, naturalSize.h);
		setGridCols(auto.gridCols);
		setGridRows(auto.gridRows);
		setFit("contain");
		setOffsetX(0);
		setOffsetY(0);
		setScale(1);
		setAutoAdjustNotice(`Grid fitted to ${auto.gridCols}×${auto.gridRows} matching image aspect ratio.`);
	}
	function handleNudge(dxSquares, dySquares) {
		const nextX = +(offsetX + dxSquares).toFixed(3);
		const nextY = +(offsetY + dySquares).toFixed(3);
		setOffsetX(nextX);
		setOffsetY(nextY);
		applyAutoExpandIfNeeded(gridCols, gridRows, fit, nextX, nextY, scale);
	}
	function handleScaleStep(nextScale, commitAutoExpand = false) {
		const clamped = clampBackgroundScale(nextScale);
		setScale(clamped);
		if (commitAutoExpand) applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, clamped);
	}
	function handleCommitScaleInput() {
		const parsed = Number(scaleInput);
		if (!Number.isFinite(parsed)) {
			setScaleInput(String(Math.round(scale * 100)));
			return;
		}
		const clamped = clampBackgroundScale(parsed / 100);
		setScale(clamped);
		setScaleInput(String(Math.round(clamped * 100)));
		applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, clamped);
	}
	function handleInsertCustomGrid() {
		const created = createCustomMapGrid(customGrids, gridCols, gridRows);
		setCustomGrids((prev) => [...prev, created]);
		setSelectedGridId(created.id);
		setActiveTab("grids");
		setAutoAdjustNotice(`Inserted "${created.label}" (${created.cols}×${created.rows}). Drag it on the preview to position over any area.`);
	}
	function handleUpdateCustomGrid(id, patch) {
		setCustomGrids((prev) => prev.map((g) => g.id === id ? {
			...g,
			...patch
		} : g));
	}
	function handleDuplicateCustomGrid(source) {
		const dup = createCustomMapGrid(customGrids, gridCols, gridRows, {
			label: `${source.label} Copy`,
			cols: source.cols,
			rows: source.rows,
			cellScale: source.cellScale,
			color: source.color,
			opacity: source.opacity,
			x: Math.min(Math.max(0, gridCols - 2), +(source.x + 1.5).toFixed(2)),
			y: Math.min(Math.max(0, gridRows - 2), +(source.y + 1.5).toFixed(2))
		});
		setCustomGrids((prev) => [...prev, dup]);
		setSelectedGridId(dup.id);
	}
	function handleDeleteCustomGrid(id) {
		setCustomGrids((prev) => {
			const next = prev.filter((g) => g.id !== id);
			if (selectedGridId === id) setSelectedGridId(next[0]?.id ?? null);
			return next;
		});
	}
	function handleExpandMapForCustomGrids() {
		const bounds = computeGridBoundsForCustomGrids(gridCols, gridRows, customGrids);
		if (bounds.expanded) {
			setGridCols(bounds.gridCols);
			setGridRows(bounds.gridRows);
			setAutoAdjustNotice(`Expanded main map bounds to ${bounds.gridCols}×${bounds.gridRows} to enclose all custom grids.`);
		}
	}
	function clientToBoardPx(clientX, clientY) {
		const canvas = canvasRef.current;
		if (!canvas) return null;
		const rect = canvas.getBoundingClientRect();
		const metrics = getPreviewMetrics();
		return {
			boardX: clientX - rect.left - metrics.originX,
			boardY: clientY - rect.top - metrics.originY,
			metrics
		};
	}
	function handleCanvasWheel(e) {
		if (activeTab !== "image") return;
		e.preventDefault();
		const delta = e.deltaY < 0 ? .05 : -.05;
		handleScaleStep(scale + delta, false);
	}
	function handlePointerDown(e) {
		try {
			e.currentTarget.setPointerCapture?.(e.pointerId);
		} catch {}
		activePointersRef.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		const pt = clientToBoardPx(e.clientX, e.clientY);
		if (!pt) return;
		const { boardX, boardY, metrics } = pt;
		setAutoAdjustNotice("");
		if (activePointersRef.current.size >= 2 && activeTab === "image") {
			const pts = Array.from(activePointersRef.current.values());
			const pinch = computePinchMetrics(pts[0], pts[1]);
			pinchAlignRef.current = {
				distance: Math.max(8, pinch.distance),
				centerX: pinch.centerX,
				centerY: pinch.centerY,
				startScale: scale,
				startOffsetX: offsetX,
				startOffsetY: offsetY,
				cellPx: Math.max(4, metrics.cellPx)
			};
			dragRef.current = null;
			setIsDragging(true);
			return;
		}
		if (activeTab === "grids") {
			const hit = hitTestCustomMapGrid(boardX, boardY, customGrids, metrics.cellPx, getPointerHitRadius(e.pointerType, 13));
			if (hit) {
				setSelectedGridId(hit.grid.id);
				if (hit.handle === "se") dragRef.current = {
					kind: "resize-grid",
					pointerId: e.pointerId,
					gridId: hit.grid.id,
					originBoardX: hit.grid.x * metrics.cellPx,
					originBoardY: hit.grid.y * metrics.cellPx,
					cellPx: Math.max(4, metrics.cellPx),
					cellScale: hit.grid.cellScale
				};
				else dragRef.current = {
					kind: "move-grid",
					pointerId: e.pointerId,
					gridId: hit.grid.id,
					startClientX: e.clientX,
					startClientY: e.clientY,
					startX: hit.grid.x,
					startY: hit.grid.y,
					cellPx: Math.max(4, metrics.cellPx)
				};
				setIsDragging(true);
				return;
			}
		}
		if (activeTab === "image") {
			const cornerHit = hitTestImageCorner(boardX, boardY, metrics.boardW, metrics.boardH, getPointerHitRadius(e.pointerType, 14));
			if (cornerHit) {
				dragRef.current = {
					kind: "resize-image",
					pointerId: e.pointerId,
					corner: cornerHit.corner,
					centerX: cornerHit.rect.dx + cornerHit.rect.dw / 2,
					centerY: cornerHit.rect.dy + cornerHit.rect.dh / 2,
					startBoardX: boardX,
					startBoardY: boardY,
					startScale: scale
				};
				setIsDragging(true);
				return;
			}
		}
		dragRef.current = {
			kind: "pan-image",
			pointerId: e.pointerId,
			startClientX: e.clientX,
			startClientY: e.clientY,
			startOffsetX: offsetX,
			startOffsetY: offsetY,
			cellPx: Math.max(4, metrics.cellPx)
		};
		setIsDragging(true);
	}
	function handlePointerMove(e) {
		if (activePointersRef.current.has(e.pointerId)) activePointersRef.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		if (activePointersRef.current.size >= 2 && pinchAlignRef.current) {
			const pts = Array.from(activePointersRef.current.values());
			const pinch = computePinchMetrics(pts[0], pts[1]);
			const p = pinchAlignRef.current;
			const ratio = Math.max(1, pinch.distance) / p.distance;
			const nextScale = clampBackgroundScale(p.startScale * ratio);
			const dxSq = (pinch.centerX - p.centerX) / p.cellPx;
			const dySq = (pinch.centerY - p.centerY) / p.cellPx;
			setScale(nextScale);
			setOffsetX(+(p.startOffsetX + dxSq).toFixed(3));
			setOffsetY(+(p.startOffsetY + dySq).toFixed(3));
			return;
		}
		const drag = dragRef.current;
		if (!drag) {
			const pt = clientToBoardPx(e.clientX, e.clientY);
			if (!pt) return;
			if (activeTab === "grids") {
				const hit = hitTestCustomMapGrid(pt.boardX, pt.boardY, customGrids, pt.metrics.cellPx, 13);
				if (hit?.handle === "se") setHoverCursor("cursor-nwse-resize");
				else if (hit?.handle === "body") setHoverCursor("cursor-move");
				else setHoverCursor("cursor-grab");
			} else {
				const cornerHit = hitTestImageCorner(pt.boardX, pt.boardY, pt.metrics.boardW, pt.metrics.boardH, 14);
				if (cornerHit) setHoverCursor(cornerHit.corner === "nw" || cornerHit.corner === "se" ? "cursor-nwse-resize" : "cursor-nesw-resize");
				else setHoverCursor("cursor-grab");
			}
			return;
		}
		if (drag.pointerId !== e.pointerId) return;
		if (drag.kind === "pan-image") {
			const dxSq = (e.clientX - drag.startClientX) / drag.cellPx;
			const dySq = (e.clientY - drag.startClientY) / drag.cellPx;
			setOffsetX(+(drag.startOffsetX + dxSq).toFixed(3));
			setOffsetY(+(drag.startOffsetY + dySq).toFixed(3));
			return;
		}
		if (drag.kind === "resize-image") {
			const pt = clientToBoardPx(e.clientX, e.clientY);
			if (!pt) return;
			const nextScale = computeScaleFromCornerDrag({
				centerX: drag.centerX,
				centerY: drag.centerY,
				startX: drag.startBoardX,
				startY: drag.startBoardY,
				currentX: pt.boardX,
				currentY: pt.boardY,
				startScale: drag.startScale
			});
			setScale(nextScale);
			return;
		}
		if (drag.kind === "move-grid") {
			const dxSq = (e.clientX - drag.startClientX) / drag.cellPx;
			const dySq = (e.clientY - drag.startClientY) / drag.cellPx;
			const snappedX = Math.round((drag.startX + dxSq) * 4) / 4;
			const snappedY = Math.round((drag.startY + dySq) * 4) / 4;
			handleUpdateCustomGrid(drag.gridId, {
				x: +Math.max(-4, Math.min(34, snappedX)).toFixed(2),
				y: +Math.max(-4, Math.min(28, snappedY)).toFixed(2)
			});
			return;
		}
		if (drag.kind === "resize-grid") {
			const pt = clientToBoardPx(e.clientX, e.clientY);
			if (!pt) return;
			const sqPx = Math.max(4, drag.cellPx * drag.cellScale);
			const nextCols = Math.max(2, Math.min(36, Math.round((pt.boardX - drag.originBoardX) / sqPx)));
			const nextRows = Math.max(2, Math.min(30, Math.round((pt.boardY - drag.originBoardY) / sqPx)));
			handleUpdateCustomGrid(drag.gridId, {
				cols: nextCols,
				rows: nextRows
			});
		}
	}
	function handlePointerUp(e) {
		activePointersRef.current.delete(e.pointerId);
		try {
			e.currentTarget.releasePointerCapture?.(e.pointerId);
		} catch {}
		if (pinchAlignRef.current) {
			if (activePointersRef.current.size < 2) {
				pinchAlignRef.current = null;
				setIsDragging(false);
				applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale);
			}
			return;
		}
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== e.pointerId) return;
		dragRef.current = null;
		setIsDragging(false);
		if (drag.kind === "pan-image") {
			const dxSq = (e.clientX - drag.startClientX) / drag.cellPx;
			const dySq = (e.clientY - drag.startClientY) / drag.cellPx;
			const finalX = +(drag.startOffsetX + dxSq).toFixed(3);
			const finalY = +(drag.startOffsetY + dySq).toFixed(3);
			setOffsetX(finalX);
			setOffsetY(finalY);
			applyAutoExpandIfNeeded(gridCols, gridRows, fit, finalX, finalY, scale);
		} else if (drag.kind === "resize-image") {
			const pt = clientToBoardPx(e.clientX, e.clientY);
			const finalScale = pt ? computeScaleFromCornerDrag({
				centerX: drag.centerX,
				centerY: drag.centerY,
				startX: drag.startBoardX,
				startY: drag.startBoardY,
				currentX: pt.boardX,
				currentY: pt.boardY,
				startScale: drag.startScale
			}) : scale;
			setScale(finalScale);
			applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, finalScale);
		}
	}
	const currentRectCells = computeBackgroundDrawRect(naturalSize.w, naturalSize.h, gridCols, gridRows, fit, {
		gridCols,
		gridRows,
		offsetX,
		offsetY,
		scale
	});
	const fullyCovered = currentRectCells.dx >= -.04 && currentRectCells.dy >= -.04 && currentRectCells.dx + currentRectCells.dw <= gridCols + .04 && currentRectCells.dy + currentRectCells.dh <= gridRows + .04;
	const customBoundsCheck = computeGridBoundsForCustomGrids(gridCols, gridRows, customGrids);
	const selectedCustomGrid = customGrids.find((g) => g.id === selectedGridId) ?? null;
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const { width, height, cellPx, boardW, boardH, originX, originY } = getPreviewMetrics();
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.save();
		ctx.scale(dpr, dpr);
		ctx.fillStyle = "#111014";
		ctx.fillRect(0, 0, width, height);
		ctx.translate(originX, originY);
		ctx.fillStyle = "#111A2E";
		ctx.fillRect(0, 0, boardW, boardH);
		let drawnImgRect = null;
		if (imgEl && imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
			drawnImgRect = computeBackgroundDrawRect(imgEl.naturalWidth, imgEl.naturalHeight, boardW, boardH, fit, {
				gridCols,
				gridRows,
				offsetX,
				offsetY,
				scale
			});
			ctx.save();
			ctx.globalAlpha = Math.max(.2, opacity * .36);
			ctx.drawImage(imgEl, drawnImgRect.sx, drawnImgRect.sy, drawnImgRect.sw, drawnImgRect.sh, drawnImgRect.dx, drawnImgRect.dy, drawnImgRect.dw, drawnImgRect.dh);
			ctx.restore();
			ctx.save();
			ctx.beginPath();
			ctx.rect(0, 0, boardW, boardH);
			ctx.clip();
			ctx.globalAlpha = opacity;
			ctx.drawImage(imgEl, drawnImgRect.sx, drawnImgRect.sy, drawnImgRect.sw, drawnImgRect.sh, drawnImgRect.dx, drawnImgRect.dy, drawnImgRect.dw, drawnImgRect.dh);
			ctx.restore();
		}
		const palette = GRID_LINE_STYLES[gridTheme];
		ctx.strokeStyle = palette.line;
		ctx.lineWidth = 1;
		for (let x = 0; x <= gridCols; x++) {
			ctx.beginPath();
			ctx.moveTo(x * cellPx, 0);
			ctx.lineTo(x * cellPx, boardH);
			ctx.stroke();
		}
		for (let y = 0; y <= gridRows; y++) {
			ctx.beginPath();
			ctx.moveTo(0, y * cellPx);
			ctx.lineTo(boardW, y * cellPx);
			ctx.stroke();
		}
		ctx.strokeStyle = palette.border;
		ctx.lineWidth = 2;
		ctx.strokeRect(0, 0, boardW, boardH);
		drawCustomMapGrids(ctx, customGrids, cellPx, {
			selectedId: activeTab === "grids" ? selectedGridId : null,
			showLabels: true,
			showHandles: activeTab === "grids"
		});
		if (activeTab === "image" && drawnImgRect) {
			ctx.save();
			ctx.strokeStyle = "rgba(229, 184, 91, 0.85)";
			ctx.lineWidth = 1.5;
			ctx.setLineDash([5, 4]);
			ctx.strokeRect(drawnImgRect.dx, drawnImgRect.dy, drawnImgRect.dw, drawnImgRect.dh);
			ctx.setLineDash([]);
			const handleSize = 11;
			const corners = [
				{
					x: drawnImgRect.dx,
					y: drawnImgRect.dy
				},
				{
					x: drawnImgRect.dx + drawnImgRect.dw,
					y: drawnImgRect.dy
				},
				{
					x: drawnImgRect.dx,
					y: drawnImgRect.dy + drawnImgRect.dh
				},
				{
					x: drawnImgRect.dx + drawnImgRect.dw,
					y: drawnImgRect.dy + drawnImgRect.dh
				}
			];
			for (const c of corners) {
				ctx.fillStyle = "#E8B95C";
				ctx.fillRect(c.x - handleSize / 2, c.y - handleSize / 2, handleSize, handleSize);
				ctx.strokeStyle = "#111014";
				ctx.lineWidth = 1.5;
				ctx.strokeRect(c.x - handleSize / 2, c.y - handleSize / 2, handleSize, handleSize);
			}
			ctx.restore();
		}
		const step = cellPx < 18 ? 2 : 1;
		ctx.fillStyle = "#A99E8D";
		ctx.font = "10px \"JetBrains Mono\", monospace";
		ctx.textAlign = "center";
		for (let x = 0; x < gridCols; x += step) ctx.fillText(getColumnLabel(x), x * cellPx + cellPx / 2, -6);
		ctx.textAlign = "right";
		for (let y = 0; y < gridRows; y += step) ctx.fillText(String(y + 1), -6, y * cellPx + cellPx / 2 + 3);
		ctx.restore();
	}, [
		imgEl,
		previewWidth,
		gridCols,
		gridRows,
		fit,
		opacity,
		offsetX,
		offsetY,
		scale,
		gridTheme,
		customGrids,
		selectedGridId,
		activeTab
	]);
	function handleConfirmApply() {
		let finalCols = gridCols;
		let finalRows = gridRows;
		let finalFit = fit;
		let finalOffsetX = offsetX;
		let finalOffsetY = offsetY;
		let finalScale = scale;
		if (autoCoverGrid && !fullyCovered) {
			const res = expandGridToCoverAlignedImage({
				imgW: naturalSize.w,
				imgH: naturalSize.h,
				gridCols: finalCols,
				gridRows: finalRows,
				fit: finalFit,
				offsetX: finalOffsetX,
				offsetY: finalOffsetY,
				scale: finalScale
			});
			finalCols = res.gridCols;
			finalRows = res.gridRows;
			finalFit = res.fit;
			finalOffsetX = res.offsetX;
			finalOffsetY = res.offsetY;
			finalScale = clampBackgroundScale(res.scale);
		}
		const gridBounds = computeGridBoundsForCustomGrids(finalCols, finalRows, customGrids);
		finalCols = gridBounds.gridCols;
		finalRows = gridBounds.gridRows;
		onApply({
			gridCols: finalCols,
			gridRows: finalRows,
			backgroundFit: finalFit,
			backgroundOpacity: opacity,
			backgroundOffsetX: finalOffsetX,
			backgroundOffsetY: finalOffsetY,
			backgroundScale: finalScale,
			customGrids
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Align Map Background to Grid",
		"data-testid": "map-bg-align-modal",
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-xl bg-[#242129] border border-[#363140] overflow-hidden shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3.5 flex items-start justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { className: "w-4 h-4 text-[#E8B95C] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base sm:text-lg font-bold text-[#F1E8D8] truncate",
								children: "Align Map Background & Grids"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#A99E8D] mt-0.5 truncate",
							children: [fileName || "Uploaded Background", " · Drag the image to align, drag gold corners to shrink or grow, or insert custom grids for multi-area maps."]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Cancel background alignment",
						onClick: onCancel,
						className: "w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#A99E8D] hover:text-[#F1E8D8] hover:bg-[#2F2A37] shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-8 space-y-2.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 font-medium text-[#E8B95C]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Move, { className: "w-3.5 h-3.5 shrink-0" }), activeTab === "grids" ? "Drag a custom grid to move it · Drag its corner square to resize" : "Drag to align · Pinch, drag gold corners, or scroll to shrink/grow"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": "align-quick-insert-grid-btn",
											onClick: handleInsertCustomGrid,
											className: "min-h-[30px] inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#2F2A37] border border-[#D99A32]/70 text-[11px] font-semibold text-[#E8B95C] hover:bg-[#363140]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), "Insert Grid"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#A99E8D] text-[11px] ml-1",
											children: "Lines:"
										}),
										[
											"gold",
											"light",
											"dark"
										].map((themeKey) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setGridTheme(themeKey),
											className: `min-h-[30px] px-2 py-0.5 rounded text-[11px] font-semibold border transition-colors ${gridTheme === themeKey ? "bg-[#D99A32] border-[#D99A32] text-[#111014]" : "bg-[#1A1820] border-[#363140] text-[#D4C8B4] hover:border-[#D99A32]"}`,
											children: GRID_LINE_STYLES[themeKey].label
										}, themeKey))
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: previewWrapRef,
								className: "relative rounded-xl border border-[#363140] bg-[#111014] overflow-hidden",
								children: [
									pdfLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 z-10 bg-[#111014]/80 flex items-center justify-center gap-2 text-xs font-semibold text-[#E8B95C]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "Rendering PDF page..."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
										ref: canvasRef,
										"data-testid": "map-bg-align-canvas",
										onPointerDown: handlePointerDown,
										onPointerMove: handlePointerMove,
										onPointerUp: handlePointerUp,
										onPointerCancel: handlePointerUp,
										onWheel: handleCanvasWheel,
										className: `block w-full touch-none select-none ${isDragging ? "cursor-grabbing" : hoverCursor}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2 bg-[#1A1820] border-t border-[#363140] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#D4C8B4]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-testid": "align-grid-summary",
											className: "font-mono-tabular font-semibold text-[#E8B95C]",
											children: [
												"Grid: ",
												gridCols,
												"×",
												gridRows,
												" (",
												gridCols * 5,
												"×",
												gridRows * 5,
												" ft)",
												customGrids.length > 0 ? ` · +${customGrids.length} custom ${customGrids.length === 1 ? "grid" : "grids"}` : ""
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-testid": "align-offset-readout",
											className: "font-mono-tabular text-[#A99E8D]",
											children: [
												"Offset X: ",
												offsetX >= 0 ? `+${offsetX.toFixed(2)}` : offsetX.toFixed(2),
												" sq · Y:",
												" ",
												offsetY >= 0 ? `+${offsetY.toFixed(2)}` : offsetY.toFixed(2),
												" sq · Scale:",
												" ",
												Math.round(scale * 100),
												"%"
											]
										})]
									})
								]
							}),
							autoAdjustNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								className: "text-xs font-medium text-emerald-300 bg-[#102E24] border border-emerald-700/70 rounded-lg px-3 py-2",
								children: autoAdjustNotice
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-4 space-y-3 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#1A1820] border border-[#363140]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "align-tab-image",
									onClick: () => setActiveTab("image"),
									className: `min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${activeTab === "image" ? "bg-[#D99A32] text-[#111014]" : "text-[#D4C8B4] hover:bg-[#242129]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Move, { className: "w-3.5 h-3.5" }), "Image & Scale"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "align-tab-grids",
									onClick: () => setActiveTab("grids"),
									className: `min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${activeTab === "grids" ? "bg-[#D99A32] text-[#111014]" : "text-[#D4C8B4] hover:bg-[#242129]"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }),
										"Custom Grids (",
										customGrids.length,
										")"
									]
								})]
							}),
							fileType === "pdf" && pdfPageCount > 1 && onChangePdfPage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#1A1820] border border-[#363140] p-3 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold text-[#E8B95C]",
									children: "PDF Page Selection"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: pdfLoading || pdfPageNumber <= 1,
											onClick: () => onChangePdfPage(pdfPageNumber - 1),
											className: "min-h-[36px] px-2.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-semibold text-[#F1E8D8] hover:bg-[#2F2A37] disabled:opacity-40 inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3.5 h-3.5" }), "Prev"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-xs font-semibold text-[#F1E8D8]",
											children: [
												"Page ",
												pdfPageNumber,
												" / ",
												pdfPageCount
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: pdfLoading || pdfPageNumber >= pdfPageCount,
											onClick: () => onChangePdfPage(pdfPageNumber + 1),
											className: "min-h-[36px] px-2.5 rounded-lg border border-[#363140] bg-[#242129] text-xs font-semibold text-[#F1E8D8] hover:bg-[#2F2A37] disabled:opacity-40 inline-flex items-center gap-1",
											children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
										})
									]
								})]
							}),
							activeTab === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#1A1820] border border-[#363140] p-3 space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#E8B95C]",
												children: "Shrink / Grow Image"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleScaleStep(1, true),
												className: "text-[11px] font-semibold text-[#A99E8D] hover:text-[#E8B95C]",
												children: "Reset 100%"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"data-testid": "align-scale-minus-10",
													"aria-label": "Shrink image 10 percent",
													onClick: () => handleScaleStep(scale - .1, true),
													className: "min-h-[36px] px-2 rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[11px] font-mono-tabular font-semibold text-[#F1E8D8] shrink-0",
													children: "-10%"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"data-testid": "align-scale-minus-1",
													"aria-label": "Shrink image 1 percent",
													onClick: () => handleScaleStep(scale - .01, true),
													className: "min-h-[36px] px-2 rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[11px] font-mono-tabular font-semibold text-[#F1E8D8] shrink-0",
													children: "-1%"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative flex-1 min-w-[66px] flex items-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														"aria-label": "Background image scale percent",
														"data-testid": "align-scale-input",
														min: Math.round(MAP_BG_MIN_SCALE * 100),
														max: Math.round(300),
														value: scaleInput,
														onChange: (e) => setScaleInput(e.target.value),
														onBlur: handleCommitScaleInput,
														onKeyDown: (e) => {
															if (e.key === "Enter") {
																e.preventDefault();
																handleCommitScaleInput();
															}
														},
														className: "w-full min-h-[36px] pl-2 pr-5 rounded-lg border border-[#D99A32]/60 bg-[#242129] text-center font-mono-tabular text-xs font-bold text-[#E8B95C] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "pointer-events-none absolute right-2 text-[11px] font-mono-tabular text-[#A99E8D]",
														children: "%"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"data-testid": "align-scale-plus-1",
													"aria-label": "Grow image 1 percent",
													onClick: () => handleScaleStep(scale + .01, true),
													className: "min-h-[36px] px-2 rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[11px] font-mono-tabular font-semibold text-[#F1E8D8] shrink-0",
													children: "+1%"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"data-testid": "align-scale-plus-10",
													"aria-label": "Grow image 10 percent",
													onClick: () => handleScaleStep(scale + .1, true),
													className: "min-h-[36px] px-2 rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[11px] font-mono-tabular font-semibold text-[#F1E8D8] shrink-0",
													children: "+10%"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[10px] font-mono-tabular text-[#A99E8D]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "25% (Shrink)" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100%" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "300% (Grow)" })
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												"aria-label": "Background image scale",
												"data-testid": "align-scale-slider",
												min: 25,
												max: 300,
												step: 1,
												value: Math.round(scale * 100),
												onChange: (e) => handleScaleStep(Number(e.target.value) / 100, false),
												onPointerUp: () => applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale),
												onKeyUp: () => applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale),
												className: "w-full accent-[#D99A32] cursor-pointer"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-6 gap-1",
											children: SCALE_PRESETS.map((preset) => {
												const active = Math.abs(scale - preset) < .015;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													"data-testid": `align-scale-preset-${Math.round(preset * 100)}`,
													onClick: () => handleScaleStep(preset, true),
													className: `min-h-[30px] rounded font-mono-tabular text-[10px] font-semibold border transition-colors ${active ? "bg-[#D99A32] border-[#D99A32] text-[#111014]" : "bg-[#242129] border-[#363140] text-[#D4C8B4] hover:border-[#D99A32]"}`,
													children: [Math.round(preset * 100), "%"]
												}, preset);
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#1A1820] border border-[#363140] p-3 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#E8B95C]",
											children: "Position Alignment"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1",
											children: [
												.05,
												.1,
												.25
											].map((stepVal) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setNudgeStep(stepVal),
												className: `px-1.5 py-0.5 rounded font-mono-tabular text-[10px] font-semibold border ${nudgeStep === stepVal ? "bg-[#D99A32] border-[#D99A32] text-[#111014]" : "bg-[#242129] border-[#363140] text-[#A99E8D]"}`,
												children: [stepVal, "sq"]
											}, stepVal))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-1.5 max-w-[168px] mx-auto",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Nudge image up",
												"data-testid": "align-nudge-up",
												onClick: () => handleNudge(0, -nudgeStep),
												className: "min-h-[34px] rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[#F1E8D8] inline-flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Nudge image left",
												"data-testid": "align-nudge-left",
												onClick: () => handleNudge(-nudgeStep, 0),
												className: "min-h-[34px] rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[#F1E8D8] inline-flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Reset image position and scale",
												"data-testid": "align-reset-btn",
												onClick: handleAutoFitWholeImage,
												className: "min-h-[34px] rounded-lg bg-[#2F2A37] border border-[#363140] hover:border-[#D99A32] text-[#E8B95C] inline-flex items-center justify-center",
												title: "Re-center & auto-fit grid",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Nudge image right",
												"data-testid": "align-nudge-right",
												onClick: () => handleNudge(nudgeStep, 0),
												className: "min-h-[34px] rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[#F1E8D8] inline-flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Nudge image down",
												"data-testid": "align-nudge-down",
												onClick: () => handleNudge(0, nudgeStep),
												className: "min-h-[34px] rounded-lg bg-[#242129] border border-[#363140] hover:border-[#D99A32] text-[#F1E8D8] inline-flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#1A1820] border border-[#363140] p-3 space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#E8B95C]",
												children: "Primary Grid Coverage"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "align-autofit-grid-btn",
												onClick: handleAutoFitWholeImage,
												className: "inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#2F2A37] border border-[#D99A32]/60 text-[11px] font-semibold text-[#E8B95C] hover:bg-[#363140]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3 h-3" }), "Auto-Fit Grid"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-start gap-2 text-xs text-[#D4C8B4] cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: autoCoverGrid,
												onChange: (e) => {
													const checked = e.target.checked;
													setAutoCoverGrid(checked);
													if (checked) applyAutoExpandIfNeeded(gridCols, gridRows, fit, offsetX, offsetY, scale);
												},
												className: "mt-0.5 accent-[#D99A32]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auto-adjust grid to cover the full image on release" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] text-[#A99E8D]",
													children: [
														"Columns (",
														8,
														"–",
														36,
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													"aria-label": "Preview Grid Columns",
													min: 8,
													max: 36,
													value: gridCols,
													onChange: (e) => setGridCols(Math.max(8, Math.min(36, Math.round(Number(e.target.value) || gridCols)))),
													className: "mt-1 w-full min-h-[36px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] text-[#A99E8D]",
													children: [
														"Rows (",
														8,
														"–",
														30,
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													"aria-label": "Preview Grid Rows",
													min: 8,
													max: 30,
													value: gridRows,
													onChange: (e) => setGridRows(Math.max(8, Math.min(30, Math.round(Number(e.target.value) || gridRows)))),
													className: "mt-1 w-full min-h-[36px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-xs text-[#D4C8B4]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: "Background Opacity"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-[#E8B95C]",
													children: [Math.round(opacity * 100), "%"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												"aria-label": "Preview background opacity",
												min: 15,
												max: 100,
												step: 5,
												value: Math.round(opacity * 100),
												onChange: (e) => setOpacity(Number(e.target.value) / 100),
												className: "mt-1 w-full accent-[#D99A32] cursor-pointer"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#A99E8D]",
												children: "Fit Mode"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												"aria-label": "Preview fit mode",
												value: fit,
												onChange: (e) => setFit(e.target.value),
												className: "mt-1 w-full min-h-[36px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs text-[#F1E8D8]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "contain",
														children: "Contain (Full Image Visible)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "stretch",
														children: "Stretch to Grid"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "cover",
														children: "Cover (Fill Grid)"
													})
												]
											})]
										})
									]
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#1A1820] border border-[#363140] p-3 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-semibold text-[#E8B95C]",
											children: "Multi-Area Custom Grids"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#A99E8D]",
											children: "Insert independent grids for separate rooms, floors, or encounter zones."
										})] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "align-insert-custom-grid-btn",
										onClick: handleInsertCustomGrid,
										className: "w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E8B95C] text-[#111014] text-xs font-bold transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Insert Custom Grid"]
									}),
									customBoundsCheck.expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleExpandMapForCustomGrids,
										className: "w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2F2A37] border border-[#D99A32]/60 text-[#E8B95C] text-[11px] font-semibold hover:bg-[#363140]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" }),
											"Expand Map to ",
											customBoundsCheck.gridCols,
											"×",
											customBoundsCheck.gridRows,
											" to Fit Grids"
										]
									}),
									customGrids.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-lg border border-dashed border-[#363140] p-4 text-center text-xs text-[#A99E8D]",
										children: "No custom grids added yet. Click “Insert Custom Grid” to overlay additional tactical grids across different areas of your map."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1 max-h-36 overflow-y-auto pr-0.5",
											children: customGrids.map((g) => {
												const isSelected = g.id === selectedGridId;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${isSelected ? "bg-[#2F2A37] border-[#D99A32] text-[#F1E8D8]" : "bg-[#242129] border-[#363140] text-[#D4C8B4] hover:border-[#363140]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setSelectedGridId(g.id),
														className: "flex items-center gap-2 min-w-0 flex-1 text-left",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "w-3 h-3 rounded-xs shrink-0 border border-black/40",
																style: { backgroundColor: g.color }
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "truncate font-semibold",
																children: g.label
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-tabular text-[10px] text-[#A99E8D] shrink-0",
																children: [
																	g.cols,
																	"×",
																	g.rows
																]
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-0.5 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Toggle ${g.label} visibility`,
																onClick: () => handleUpdateCustomGrid(g.id, { visible: g.visible === false }),
																className: "w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#1A1820] text-[#A99E8D] hover:text-[#F1E8D8]",
																children: g.visible === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Duplicate ${g.label}`,
																onClick: () => handleDuplicateCustomGrid(g),
																className: "w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#1A1820] text-[#A99E8D] hover:text-[#F1E8D8]",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Delete ${g.label}`,
																onClick: () => handleDeleteCustomGrid(g.id),
																className: "w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[#1A1820] text-rose-400 hover:text-rose-300",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
															})
														]
													})]
												}, g.id);
											})
										}), selectedCustomGrid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": "align-custom-grid-inspector",
											className: "rounded-lg bg-[#242129] border border-[#363140] p-2.5 space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#A99E8D]",
														children: "Area Label"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														"aria-label": "Custom Grid Label",
														value: selectedCustomGrid.label,
														onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { label: e.target.value }),
														className: "mt-1 w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#1A1820] text-xs text-[#F1E8D8]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] text-[#A99E8D]",
															children: "Columns"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															"aria-label": "Custom Grid Columns",
															min: 2,
															max: 36,
															value: selectedCustomGrid.cols,
															onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { cols: Math.max(2, Math.min(36, Math.round(Number(e.target.value) || selectedCustomGrid.cols))) }),
															className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#1A1820] font-mono-tabular text-xs text-[#F1E8D8]"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] text-[#A99E8D]",
															children: "Rows"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															"aria-label": "Custom Grid Rows",
															min: 2,
															max: 30,
															value: selectedCustomGrid.rows,
															onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { rows: Math.max(2, Math.min(30, Math.round(Number(e.target.value) || selectedCustomGrid.rows))) }),
															className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#1A1820] font-mono-tabular text-xs text-[#F1E8D8]"
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] text-[#A99E8D]",
															children: "X Position (sq)"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															step: .25,
															"aria-label": "Custom Grid X",
															value: selectedCustomGrid.x,
															onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { x: +(Number(e.target.value) || 0).toFixed(2) }),
															className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#1A1820] font-mono-tabular text-xs text-[#F1E8D8]"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] text-[#A99E8D]",
															children: "Y Position (sq)"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															step: .25,
															"aria-label": "Custom Grid Y",
															value: selectedCustomGrid.y,
															onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { y: +(Number(e.target.value) || 0).toFixed(2) }),
															className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#1A1820] font-mono-tabular text-xs text-[#F1E8D8]"
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between text-[11px] text-[#D4C8B4]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cell Size Multiplier" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-[#E8B95C]",
															children: [selectedCustomGrid.cellScale.toFixed(2), "×"]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-1 flex items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": "Decrease custom grid cell size",
																onClick: () => handleUpdateCustomGrid(selectedCustomGrid.id, { cellScale: Math.max(.5, +(selectedCustomGrid.cellScale - .1).toFixed(2)) }),
																className: "w-7 h-7 inline-flex items-center justify-center rounded bg-[#1A1820] border border-[#363140] text-[#F1E8D8] hover:border-[#D99A32]",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3 h-3" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "range",
																"aria-label": "Custom Grid Cell Scale",
																min: 50,
																max: 250,
																step: 5,
																value: Math.round(selectedCustomGrid.cellScale * 100),
																onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { cellScale: +(Number(e.target.value) / 100).toFixed(2) }),
																className: "flex-1 accent-[#D99A32] cursor-pointer"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": "Increase custom grid cell size",
																onClick: () => handleUpdateCustomGrid(selectedCustomGrid.id, { cellScale: Math.min(2.5, +(selectedCustomGrid.cellScale + .1).toFixed(2)) }),
																className: "w-7 h-7 inline-flex items-center justify-center rounded bg-[#1A1820] border border-[#363140] text-[#F1E8D8] hover:border-[#D99A32]",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" })
															})
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#A99E8D]",
														children: "Grid Color"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center gap-1.5",
														children: CUSTOM_GRID_COLORS.map((hex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Set custom grid color ${hex}`,
															onClick: () => handleUpdateCustomGrid(selectedCustomGrid.id, { color: hex }),
															className: `w-8 h-8 rounded-md border-2 transition-transform cursor-pointer ${selectedCustomGrid.color === hex ? "border-white scale-110" : "border-[#111014]"}`,
															style: { backgroundColor: hex }
														}, hex))
													})]
												})
											]
										})]
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-t border-[#363140] px-4 sm:px-5 py-3 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 shrink-0 pb-safe",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-[#A99E8D]",
						children: fullyCovered ? `Full image covered within ${gridCols}×${gridRows} grid${customGrids.length > 0 ? ` + ${customGrids.length} custom ${customGrids.length === 1 ? "grid" : "grids"}.` : "."}` : `Image extends past edges — grid will auto-expand on apply.`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onCancel,
							className: "min-h-[42px] sm:min-h-[38px] px-4 py-1.5 rounded-lg border border-[#363140] bg-[#242129] hover:bg-[#2F2A37] text-xs font-semibold text-[#D4C8B4]",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "apply-bg-align-btn",
							disabled: pdfLoading,
							onClick: handleConfirmApply,
							className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E8B95C] text-[#111014] text-xs font-bold disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), "Apply Background & Grids"]
						})]
					})]
				})
			]
		})
	});
};
// src/utils/mapEditorTools.ts
/**
* Select/deselect toggle transition for Map Editor tools.
* Clicking an active tool deselects it (returning null for Free-Roam mode).
* Clicking an inactive tool selects it for editing.
*/
function toggleMapEditorTool(currentTool, clickedTool) {
	return currentTool === clickedTool ? null : clickedTool;
}
function isFreeRoamMode(tool) {
	return tool === null;
}
function getMapEditorToolHint(tool, fogPaintMode) {
	if (tool === null) return "Free-Roam Mode — Drag to explore the map or pinch to zoom without placing tiles. Tap any edit tool to activate it.";
	switch (tool) {
		case "grids": return "Drag any custom grid to move it across areas, or drag its bottom-right handle to resize. Tap Grids again to free-roam.";
		case "fog": return fogPaintMode === "hide" ? "Tap or drag across grid squares to conceal them under Fog of War, or tap Fog again to free-roam." : "Tap or drag across fogged squares to reveal them, or tap Fog again to free-roam.";
		case "room": return "Drag a rectangle to build room walls automatically. Tap Room Box again to free-roam.";
		case "rect": return "Drag a rectangle to fill an area with the active brush. Tap Fill Box again to free-roam.";
		case "line": return "Drag from start to end to draw straight walls, rivers, or paths. Tap Line again to free-roam.";
		case "fill": return "Tap any region to flood-fill with the active terrain. Tap Bucket Fill again to free-roam.";
		case "erase": return "Tap or drag across grid squares to erase terrain. Tap Eraser again to free-roam.";
		default: return "Tap or drag across grid squares to paint. Tap Brush again to deselect and free-roam.";
	}
}
// src/components/MapEditorView.tsx
var MiniMapPreview = ({ map, isDarkMode }) => {
	const ref = (0, import_react.useRef)(null);
	const [bgImg, setBgImg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!map.backgroundImageUrl) {
			setBgImg(null);
			return;
		}
		let cancelled = false;
		const img = new Image();
		img.onload = () => {
			if (!cancelled) setBgImg(img);
		};
		img.onerror = () => {
			if (!cancelled) setBgImg(null);
		};
		img.src = map.backgroundImageUrl;
		return () => {
			cancelled = true;
		};
	}, [map.backgroundImageUrl]);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const width = 220;
		const height = 132;
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = "100%";
		canvas.style.height = "100%";
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.save();
		ctx.scale(dpr, dpr);
		ctx.fillStyle = isDarkMode ? "#111014" : "#F1E8D8";
		ctx.fillRect(0, 0, width, height);
		const cell = Math.min(208 / Math.max(1, map.gridCols), 120 / Math.max(1, map.gridRows));
		const boardW = map.gridCols * cell;
		const boardH = map.gridRows * cell;
		const ox = (width - boardW) / 2;
		const oy = (height - boardH) / 2;
		ctx.translate(ox, oy);
		ctx.fillStyle = isDarkMode ? "#1B1921" : "#ffffff";
		ctx.fillRect(0, 0, boardW, boardH);
		if (bgImg && bgImg.naturalWidth > 0 && bgImg.naturalHeight > 0) {
			const rect = computeBackgroundDrawRect(bgImg.naturalWidth, bgImg.naturalHeight, boardW, boardH, map.backgroundFit ?? "stretch", {
				gridCols: map.gridCols,
				gridRows: map.gridRows,
				offsetX: map.backgroundOffsetX,
				offsetY: map.backgroundOffsetY,
				scale: map.backgroundScale
			});
			ctx.save();
			ctx.beginPath();
			ctx.rect(0, 0, boardW, boardH);
			ctx.clip();
			ctx.globalAlpha = map.backgroundOpacity ?? .85;
			ctx.drawImage(bgImg, rect.sx, rect.sy, rect.sw, rect.sh, rect.dx, rect.dy, rect.dw, rect.dh);
			ctx.restore();
		}
		for (const [key, terrain] of Object.entries(map.terrain)) {
			const [cx, cy] = key.split(",").map(Number);
			if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
			if (cx < 0 || cy < 0 || cx >= map.gridCols || cy >= map.gridRows) continue;
			drawTerrainTile(ctx, cx * cell, cy * cell, cell, terrain, isDarkMode);
		}
		drawCustomMapGrids(ctx, map.customGrids, cell, {
			showLabels: false,
			showHandles: false
		});
		drawFogOfWarLayer(ctx, map.fog, map.gridCols, map.gridRows, cell, {
			viewerRole: "GM",
			isDarkMode,
			compact: true
		});
		ctx.strokeStyle = isDarkMode ? "rgba(148, 163, 184, 0.22)" : "rgba(15, 23, 42, 0.14)";
		ctx.lineWidth = .75;
		ctx.strokeRect(0, 0, boardW, boardH);
		ctx.restore();
	}, [
		map,
		isDarkMode,
		bgImg
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-32 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref,
			"aria-hidden": "true",
			className: "block w-full h-full"
		})
	});
};
var MapEditorView = ({ savedMaps, campaigns, selectedCampaignId, initialDraft, onClearInitialDraft, onCreateMap, onUpdateMap, onDeleteMap, onPushMapToCampaign, isDarkMode }) => {
	const canvasRef = (0, import_react.useRef)(null);
	const containerRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const bgFileInputRef = (0, import_react.useRef)(null);
	const bgPdfFileRef = (0, import_react.useRef)(null);
	const isDrawingRef = (0, import_react.useRef)(false);
	const preStrokeFogRef = (0, import_react.useRef)(null);
	const primaryPointerIdRef = (0, import_react.useRef)(null);
	const activePointersRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const pinchStartRef = (0, import_react.useRef)(null);
	const panStartRef = (0, import_react.useRef)(null);
	const customGridDragRef = (0, import_react.useRef)(null);
	const strokeModifiedRef = (0, import_react.useRef)(false);
	const preStrokeTerrainRef = (0, import_react.useRef)(null);
	const hasAutoFittedRef = (0, import_react.useRef)(null);
	const defaultCampaignId = selectedCampaignId || campaigns[0]?.id || "";
	const [mobilePanel, setMobilePanel] = (0, import_react.useState)("canvas");
	const [codexTab, setCodexTab] = (0, import_react.useState)("creatures");
	const [libraryFilterCampaignId, setLibraryFilterCampaignId] = (0, import_react.useState)(defaultCampaignId || "all");
	const [editingMapId, setEditingMapId] = (0, import_react.useState)(null);
	const [mapName, setMapName] = (0, import_react.useState)("Untitled Battlemap");
	const [mapDescription, setMapDescription] = (0, import_react.useState)("");
	const [assignedCampaignId, setAssignedCampaignId] = (0, import_react.useState)(defaultCampaignId);
	const [visibleToPlayers, setVisibleToPlayers] = (0, import_react.useState)(true);
	const [gridCols, setGridCols] = (0, import_react.useState)(16);
	const [gridRows, setGridRows] = (0, import_react.useState)(12);
	const [customColsInput, setCustomColsInput] = (0, import_react.useState)(16);
	const [customRowsInput, setCustomRowsInput] = (0, import_react.useState)(12);
	const [terrain, setTerrain] = (0, import_react.useState)({});
	const [fog, setFog] = (0, import_react.useState)({});
	const [fogPaintMode, setFogPaintMode] = (0, import_react.useState)("hide");
	const [stagedMonsters, setStagedMonsters] = (0, import_react.useState)([]);
	const [customGrids, setCustomGrids] = (0, import_react.useState)([]);
	const [selectedCustomGridId, setSelectedCustomGridId] = (0, import_react.useState)(null);
	const [backgroundImageUrl, setBackgroundImageUrl] = (0, import_react.useState)(void 0);
	const [backgroundFileName, setBackgroundFileName] = (0, import_react.useState)(void 0);
	const [backgroundFileType, setBackgroundFileType] = (0, import_react.useState)(void 0);
	const [backgroundOpacity, setBackgroundOpacity] = (0, import_react.useState)(.85);
	const [backgroundFit, setBackgroundFit] = (0, import_react.useState)("stretch");
	const [backgroundOffsetX, setBackgroundOffsetX] = (0, import_react.useState)(0);
	const [backgroundOffsetY, setBackgroundOffsetY] = (0, import_react.useState)(0);
	const [backgroundScale, setBackgroundScale] = (0, import_react.useState)(1);
	const [pdfPageCount, setPdfPageCount] = (0, import_react.useState)(0);
	const [pdfPageNumber, setPdfPageNumber] = (0, import_react.useState)(1);
	const [bgLoading, setBgLoading] = (0, import_react.useState)(false);
	const [bgError, setBgError] = (0, import_react.useState)("");
	const [bgImageEl, setBgImageEl] = (0, import_react.useState)(null);
	const [pendingBgAlign, setPendingBgAlign] = (0, import_react.useState)(null);
	const [undoStack, setUndoStack] = (0, import_react.useState)([]);
	const [redoStack, setRedoStack] = (0, import_react.useState)([]);
	const [tool, setTool] = (0, import_react.useState)(null);
	const [brushTerrain, setBrushTerrain] = (0, import_react.useState)("wall");
	const [dragStartCell, setDragStartCell] = (0, import_react.useState)(null);
	const [dragEndCell, setDragEndCell] = (0, import_react.useState)(null);
	const [hoverCell, setHoverCell] = (0, import_react.useState)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [pan, setPan] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [containerWidth, setContainerWidth] = (0, import_react.useState)(0);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const cellSize = 42;
	function showStatus(msg) {
		setStatusMessage(msg);
		window.setTimeout(() => {
			setStatusMessage((prev) => prev === msg ? "" : prev);
		}, 3800);
	}
	(0, import_react.useEffect)(() => {
		if (!backgroundImageUrl) {
			setBgImageEl(null);
			return;
		}
		let cancelled = false;
		const img = new Image();
		img.onload = () => {
			if (!cancelled) setBgImageEl(img);
		};
		img.onerror = () => {
			if (!cancelled) setBgImageEl(null);
		};
		img.src = backgroundImageUrl;
		return () => {
			cancelled = true;
		};
	}, [backgroundImageUrl]);
	(0, import_react.useEffect)(() => {
		const nextCampId = selectedCampaignId || campaigns[0]?.id || "";
		if (!nextCampId) return;
		setLibraryFilterCampaignId(nextCampId);
		if (!editingMapId || !assignedCampaignId) setAssignedCampaignId(nextCampId);
	}, [selectedCampaignId, campaigns]);
	(0, import_react.useEffect)(() => {
		if (!initialDraft) return;
		setEditingMapId(initialDraft.id ?? null);
		setMapName(initialDraft.name);
		setMapDescription(initialDraft.description);
		setGridCols(initialDraft.gridCols);
		setGridRows(initialDraft.gridRows);
		setCustomColsInput(initialDraft.gridCols);
		setCustomRowsInput(initialDraft.gridRows);
		setTerrain({ ...initialDraft.terrain });
		setFog(sanitizeFogRecord(initialDraft.fog, initialDraft.gridCols, initialDraft.gridRows));
		setAssignedCampaignId(initialDraft.campaignId || selectedCampaignId || campaigns[0]?.id || "");
		setVisibleToPlayers(initialDraft.visibleToPlayers !== false);
		setStagedMonsters(Array.isArray(initialDraft.stagedMonsters) ? initialDraft.stagedMonsters.map((m) => ({ ...m })) : []);
		setBackgroundImageUrl(initialDraft.backgroundImageUrl);
		setBackgroundFileName(initialDraft.backgroundFileName);
		setBackgroundFileType(initialDraft.backgroundFileType);
		setBackgroundOpacity(initialDraft.backgroundOpacity ?? .85);
		setBackgroundFit(initialDraft.backgroundFit ?? "stretch");
		setBackgroundOffsetX(initialDraft.backgroundOffsetX ?? 0);
		setBackgroundOffsetY(initialDraft.backgroundOffsetY ?? 0);
		setBackgroundScale(initialDraft.backgroundScale ?? 1);
		const draftGrids = sanitizeCustomMapGrids(initialDraft.customGrids);
		setCustomGrids(draftGrids);
		setSelectedCustomGridId(draftGrids[0]?.id ?? null);
		setPendingBgAlign(null);
		bgPdfFileRef.current = null;
		setPdfPageCount(0);
		setPdfPageNumber(1);
		setBgError("");
		setUndoStack([]);
		setRedoStack([]);
		setMobilePanel("canvas");
		hasAutoFittedRef.current = null;
		onClearInitialDraft?.();
	}, [
		initialDraft,
		onClearInitialDraft,
		selectedCampaignId,
		campaigns
	]);
	(0, import_react.useEffect)(() => {
		const el = containerRef.current;
		if (!el) return;
		const updateWidth = () => {
			if (el.clientWidth > 0) setContainerWidth(el.clientWidth);
		};
		updateWidth();
		if (typeof ResizeObserver === "undefined") {
			window.addEventListener("resize", updateWidth);
			return () => window.removeEventListener("resize", updateWidth);
		}
		const observer = new ResizeObserver(updateWidth);
		observer.observe(el);
		return () => observer.disconnect();
	}, [mobilePanel]);
	function getCanvasHeight(width, rows) {
		if (width < 640) return Math.max(320, Math.min(440, Math.round(rows * cellSize * zoom) + 44));
		return Math.max(460, Math.min(600, rows * cellSize + 40));
	}
	function fitCanvasToView(cols = gridCols) {
		const width = containerRef.current?.clientWidth || containerWidth || 800;
		const gridPixelW = cols * cellSize;
		const fitted = width < gridPixelW + 32 ? Math.max(.4, Math.min(1, +((width - 28) / gridPixelW).toFixed(2))) : 1;
		setZoom(fitted);
		setPan({
			x: 0,
			y: 0
		});
	}
	(0, import_react.useEffect)(() => {
		if (containerWidth <= 0) return;
		const key = `${gridCols}x${gridRows}-${editingMapId ?? "new"}`;
		if (hasAutoFittedRef.current === key) return;
		hasAutoFittedRef.current = key;
		fitCanvasToView(gridCols);
	}, [
		containerWidth,
		gridCols,
		gridRows,
		editingMapId
	]);
	function pushUndoSnapshot(snapshot) {
		setUndoStack((prev) => [...prev.slice(-29), snapshot]);
		setRedoStack([]);
	}
	function handleUndo() {
		setUndoStack((prev) => {
			if (prev.length === 0) return prev;
			const last = prev[prev.length - 1];
			setRedoStack((r) => [...r.slice(-29), { ...terrain }]);
			setTerrain(last);
			return prev.slice(0, -1);
		});
	}
	function handleRedo() {
		setRedoStack((prev) => {
			if (prev.length === 0) return prev;
			const next = prev[prev.length - 1];
			setUndoStack((u) => [...u.slice(-29), { ...terrain }]);
			setTerrain(next);
			return prev.slice(0, -1);
		});
	}
	function applyGridSize(nextCols, nextRows) {
		const clampedCols = Math.max(8, Math.min(36, Math.round(nextCols || 16)));
		const clampedRows = Math.max(8, Math.min(30, Math.round(nextRows || 12)));
		pushUndoSnapshot({ ...terrain });
		setGridCols(clampedCols);
		setGridRows(clampedRows);
		setCustomColsInput(clampedCols);
		setCustomRowsInput(clampedRows);
		setTerrain((prev) => {
			const pruned = {};
			for (const [key, val] of Object.entries(prev)) {
				const [cx, cy] = key.split(",").map(Number);
				if (cx >= 0 && cx < clampedCols && cy >= 0 && cy < clampedRows) pruned[key] = val;
			}
			return pruned;
		});
		setFog((prev) => sanitizeFogRecord(prev, clampedCols, clampedRows));
		hasAutoFittedRef.current = null;
	}
	function handleAddPerimeterWalls() {
		pushUndoSnapshot({ ...terrain });
		setTerrain((prev) => {
			const next = { ...prev };
			for (let x = 0; x < gridCols; x++) {
				next[`${x},0`] = "wall";
				next[`${x},${gridRows - 1}`] = "wall";
			}
			for (let y = 0; y < gridRows; y++) {
				next[`0,${y}`] = "wall";
				next[`${gridCols - 1},${y}`] = "wall";
			}
			const midX = Math.floor(gridCols / 2);
			next[`${midX},${gridRows - 1}`] = "door";
			return next;
		});
		showStatus("Added outer stone walls with a southern entrance door.");
	}
	function handleClearCanvas() {
		if (Object.keys(terrain).length === 0) return;
		pushUndoSnapshot({ ...terrain });
		setTerrain({});
		showStatus("Cleared all tiles on the map.");
	}
	function handleStartBlankMap() {
		setEditingMapId(null);
		setMapName("New Battlemap");
		setMapDescription("");
		setAssignedCampaignId(selectedCampaignId || campaigns[0]?.id || "");
		setVisibleToPlayers(true);
		setGridCols(16);
		setGridRows(12);
		setCustomColsInput(16);
		setCustomRowsInput(12);
		setTerrain({});
		setFog({});
		setStagedMonsters([]);
		setBackgroundImageUrl(void 0);
		setBackgroundFileName(void 0);
		setBackgroundFileType(void 0);
		setBackgroundOpacity(.85);
		setBackgroundFit("stretch");
		setBackgroundOffsetX(0);
		setBackgroundOffsetY(0);
		setBackgroundScale(1);
		setCustomGrids([]);
		setSelectedCustomGridId(null);
		setPendingBgAlign(null);
		bgPdfFileRef.current = null;
		setPdfPageCount(0);
		setPdfPageNumber(1);
		setBgError("");
		setUndoStack([]);
		setRedoStack([]);
		hasAutoFittedRef.current = null;
		setMobilePanel("canvas");
		showStatus("Started a fresh 16×12 blank canvas.");
	}
	function handleLoadMapForEditing(map) {
		setEditingMapId(map.id);
		setMapName(map.name);
		setMapDescription(map.description);
		setGridCols(map.gridCols);
		setGridRows(map.gridRows);
		setCustomColsInput(map.gridCols);
		setCustomRowsInput(map.gridRows);
		setTerrain({ ...map.terrain });
		setFog(sanitizeFogRecord(map.fog, map.gridCols, map.gridRows));
		setStagedMonsters(Array.isArray(map.stagedMonsters) ? map.stagedMonsters.map((m) => ({ ...m })) : []);
		setAssignedCampaignId(map.campaignId || selectedCampaignId || campaigns[0]?.id || "");
		setVisibleToPlayers(map.visibleToPlayers !== false);
		setBackgroundImageUrl(map.backgroundImageUrl);
		setBackgroundFileName(map.backgroundFileName);
		setBackgroundFileType(map.backgroundFileType);
		setBackgroundOpacity(map.backgroundOpacity ?? .85);
		setBackgroundFit(map.backgroundFit ?? "stretch");
		setBackgroundOffsetX(map.backgroundOffsetX ?? 0);
		setBackgroundOffsetY(map.backgroundOffsetY ?? 0);
		setBackgroundScale(map.backgroundScale ?? 1);
		const loadedGrids = sanitizeCustomMapGrids(map.customGrids);
		setCustomGrids(loadedGrids);
		setSelectedCustomGridId(loadedGrids[0]?.id ?? null);
		setPendingBgAlign(null);
		bgPdfFileRef.current = null;
		setPdfPageCount(0);
		setPdfPageNumber(1);
		setBgError("");
		setUndoStack([]);
		setRedoStack([]);
		hasAutoFittedRef.current = null;
		setMobilePanel("canvas");
		showStatus(`Loaded "${map.name}" into the Map Editor.`);
	}
	async function handleSelectBackgroundFile(e) {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setBgLoading(true);
		setBgError("");
		try {
			const result = await loadMapBackgroundFromFile(file, 1);
			const autoGrid = computeAutoGridForImage(result.width, result.height);
			setPendingBgAlign({
				dataUrl: result.dataUrl,
				fileName: result.fileName,
				fileType: result.fileType,
				width: result.width,
				height: result.height,
				pageCount: result.pageCount ?? 1,
				pageNumber: result.pageNumber ?? 1,
				pdfFile: result.fileType === "pdf" ? file : null,
				initialGridCols: autoGrid.gridCols,
				initialGridRows: autoGrid.gridRows,
				initialFit: "contain",
				initialOpacity: backgroundOpacity,
				initialOffsetX: 0,
				initialOffsetY: 0,
				initialScale: 1
			});
			setMobilePanel("canvas");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to load map background.";
			setBgError(msg);
			showStatus(msg);
		} finally {
			setBgLoading(false);
		}
	}
	async function handleChangePendingPdfPage(nextPage) {
		if (!pendingBgAlign?.pdfFile || pendingBgAlign.pageCount <= 1) return;
		const clamped = Math.max(1, Math.min(pendingBgAlign.pageCount, nextPage));
		if (clamped === pendingBgAlign.pageNumber) return;
		setBgLoading(true);
		setBgError("");
		try {
			const result = await loadMapBackgroundFromFile(pendingBgAlign.pdfFile, clamped);
			const autoGrid = computeAutoGridForImage(result.width, result.height);
			setPendingBgAlign((prev) => prev ? {
				...prev,
				dataUrl: result.dataUrl,
				width: result.width,
				height: result.height,
				pageCount: result.pageCount ?? prev.pageCount,
				pageNumber: result.pageNumber ?? clamped,
				initialGridCols: autoGrid.gridCols,
				initialGridRows: autoGrid.gridRows
			} : null);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to render PDF page.";
			setBgError(msg);
		} finally {
			setBgLoading(false);
		}
	}
	function handleApplyPendingBackground(aligned) {
		if (!pendingBgAlign) return;
		setBackgroundImageUrl(pendingBgAlign.dataUrl);
		setBackgroundFileName(pendingBgAlign.fileName);
		setBackgroundFileType(pendingBgAlign.fileType);
		setBackgroundFit(aligned.backgroundFit);
		setBackgroundOpacity(aligned.backgroundOpacity);
		setBackgroundOffsetX(aligned.backgroundOffsetX);
		setBackgroundOffsetY(aligned.backgroundOffsetY);
		setBackgroundScale(aligned.backgroundScale);
		const nextGrids = sanitizeCustomMapGrids(aligned.customGrids);
		setCustomGrids(nextGrids);
		setSelectedCustomGridId(nextGrids[0]?.id ?? null);
		if (pendingBgAlign.fileType === "pdf") {
			bgPdfFileRef.current = pendingBgAlign.pdfFile ?? bgPdfFileRef.current;
			setPdfPageCount(pendingBgAlign.pageCount);
			setPdfPageNumber(pendingBgAlign.pageNumber);
		} else {
			bgPdfFileRef.current = null;
			setPdfPageCount(0);
			setPdfPageNumber(1);
		}
		if (aligned.gridCols !== gridCols || aligned.gridRows !== gridRows) applyGridSize(aligned.gridCols, aligned.gridRows);
		const labelName = pendingBgAlign.fileName || "Map Background";
		setPendingBgAlign(null);
		setMobilePanel("canvas");
		showStatus(`Applied "${labelName}" aligned to ${aligned.gridCols}×${aligned.gridRows} grid${nextGrids.length > 0 ? ` with ${nextGrids.length} custom grid${nextGrids.length === 1 ? "" : "s"}` : ""}.`);
	}
	function handleInsertCustomGrid() {
		const created = createCustomMapGrid(customGrids, gridCols, gridRows);
		setCustomGrids((prev) => [...prev, created]);
		setSelectedCustomGridId(created.id);
		setTool("grids");
		showStatus(`Inserted "${created.label}" (${created.cols}×${created.rows}). Drag it on the map to position.`);
	}
	function handleUpdateCustomGrid(id, patch) {
		setCustomGrids((prev) => prev.map((g) => g.id === id ? {
			...g,
			...patch
		} : g));
	}
	function handleDuplicateCustomGrid(source) {
		const dup = createCustomMapGrid(customGrids, gridCols, gridRows, {
			label: `${source.label} Copy`,
			cols: source.cols,
			rows: source.rows,
			cellScale: source.cellScale,
			color: source.color,
			opacity: source.opacity,
			x: Math.min(Math.max(0, gridCols - 2), +(source.x + 1.5).toFixed(2)),
			y: Math.min(Math.max(0, gridRows - 2), +(source.y + 1.5).toFixed(2))
		});
		setCustomGrids((prev) => [...prev, dup]);
		setSelectedCustomGridId(dup.id);
		setTool("grids");
	}
	function handleDeleteCustomGrid(id) {
		setCustomGrids((prev) => {
			const next = prev.filter((g) => g.id !== id);
			if (selectedCustomGridId === id) setSelectedCustomGridId(next[0]?.id ?? null);
			return next;
		});
	}
	function handleExpandMapForCustomGrids() {
		const bounds = computeGridBoundsForCustomGrids(gridCols, gridRows, customGrids);
		if (bounds.expanded) {
			applyGridSize(bounds.gridCols, bounds.gridRows);
			showStatus(`Expanded main map to ${bounds.gridCols}×${bounds.gridRows} to enclose all custom grids.`);
		}
	}
	function handleAdjustBackgroundScale(nextScale) {
		setBackgroundScale(clampBackgroundScale(nextScale));
	}
	function handleOpenAlignExistingBackground() {
		if (!backgroundImageUrl) return;
		const natW = bgImageEl?.naturalWidth || gridCols * 64;
		const natH = bgImageEl?.naturalHeight || gridRows * 64;
		setPendingBgAlign({
			dataUrl: backgroundImageUrl,
			fileName: backgroundFileName,
			fileType: backgroundFileType ?? "image",
			width: natW,
			height: natH,
			pageCount: pdfPageCount,
			pageNumber: pdfPageNumber,
			pdfFile: bgPdfFileRef.current,
			initialGridCols: gridCols,
			initialGridRows: gridRows,
			initialFit: backgroundFit,
			initialOpacity: backgroundOpacity,
			initialOffsetX: backgroundOffsetX,
			initialOffsetY: backgroundOffsetY,
			initialScale: backgroundScale
		});
	}
	async function handleChangePdfPage(nextPage) {
		const pdfFile = bgPdfFileRef.current;
		if (!pdfFile || pdfPageCount <= 1) return;
		const clamped = Math.max(1, Math.min(pdfPageCount, nextPage));
		if (clamped === pdfPageNumber) return;
		setBgLoading(true);
		setBgError("");
		try {
			const result = await loadMapBackgroundFromFile(pdfFile, clamped);
			setBackgroundImageUrl(result.dataUrl);
			setPdfPageNumber(result.pageNumber ?? clamped);
			setPdfPageCount(result.pageCount ?? pdfPageCount);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to render PDF page.";
			setBgError(msg);
		} finally {
			setBgLoading(false);
		}
	}
	function handleRemoveBackground() {
		setBackgroundImageUrl(void 0);
		setBackgroundFileName(void 0);
		setBackgroundFileType(void 0);
		setBackgroundOffsetX(0);
		setBackgroundOffsetY(0);
		setBackgroundScale(1);
		setPendingBgAlign(null);
		bgPdfFileRef.current = null;
		setPdfPageCount(0);
		setPdfPageNumber(1);
		setBgError("");
		showStatus("Removed map background layer.");
	}
	const previewCells = (0, import_react.useMemo)(() => {
		if (!dragStartCell || !dragEndCell) return [];
		if (tool === "line") return getLineCells(dragStartCell, dragEndCell);
		if (tool === "room") return getRectBorderCells(dragStartCell, dragEndCell);
		if (tool === "rect") return getRectFillCells(dragStartCell, dragEndCell);
		return [];
	}, [
		tool,
		dragStartCell,
		dragEndCell
	]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return;
		const width = container.clientWidth || containerWidth;
		if (width <= 0) return;
		const height = getCanvasHeight(width, gridRows);
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.save();
		ctx.scale(dpr, dpr);
		ctx.fillStyle = isDarkMode ? "#111014" : "#F1E8D8";
		ctx.fillRect(0, 0, width, height);
		const gridPixelW = gridCols * cellSize;
		const gridPixelH = gridRows * cellSize;
		const offsetX = Math.max(18, (width - gridPixelW * zoom) / 2) + pan.x;
		const offsetY = Math.max(22, (height - gridPixelH * zoom) / 2) + pan.y;
		ctx.translate(offsetX, offsetY);
		ctx.scale(zoom, zoom);
		ctx.fillStyle = isDarkMode ? "#1B1921" : "#ffffff";
		ctx.fillRect(0, 0, gridPixelW, gridPixelH);
		if (bgImageEl && bgImageEl.naturalWidth > 0 && bgImageEl.naturalHeight > 0) {
			const drawRect = computeBackgroundDrawRect(bgImageEl.naturalWidth, bgImageEl.naturalHeight, gridPixelW, gridPixelH, backgroundFit, {
				gridCols,
				gridRows,
				offsetX: backgroundOffsetX,
				offsetY: backgroundOffsetY,
				scale: backgroundScale
			});
			ctx.save();
			ctx.beginPath();
			ctx.rect(0, 0, gridPixelW, gridPixelH);
			ctx.clip();
			ctx.globalAlpha = backgroundOpacity;
			ctx.drawImage(bgImageEl, drawRect.sx, drawRect.sy, drawRect.sw, drawRect.sh, drawRect.dx, drawRect.dy, drawRect.dw, drawRect.dh);
			ctx.restore();
		}
		for (const [key, t] of Object.entries(terrain)) {
			const [cx, cy] = key.split(",").map(Number);
			if (Number.isNaN(cx) || Number.isNaN(cy)) continue;
			if (cx < 0 || cy < 0 || cx >= gridCols || cy >= gridRows) continue;
			drawTerrainTile(ctx, cx * cellSize, cy * cellSize, cellSize, t, isDarkMode);
		}
		if (previewCells.length > 0) {
			const previewType = tool === "erase" ? "none" : brushTerrain;
			ctx.save();
			ctx.globalAlpha = .65;
			for (const c of previewCells) {
				if (previewType === "none") {
					ctx.fillStyle = "rgba(232, 91, 36, 0.25)";
					ctx.fillRect(c.x * cellSize, c.y * cellSize, cellSize, cellSize);
				} else drawTerrainTile(ctx, c.x * cellSize, c.y * cellSize, cellSize, previewType, isDarkMode);
				ctx.strokeStyle = previewType === "none" ? "#E85B24" : "#D99A32";
				ctx.lineWidth = 1.5;
				ctx.strokeRect(c.x * cellSize + 1, c.y * cellSize + 1, 40, 40);
			}
			ctx.restore();
		}
		ctx.strokeStyle = bgImageEl ? isDarkMode ? "rgba(241, 232, 216, 0.32)" : "rgba(17, 16, 20, 0.28)" : isDarkMode ? "rgba(212, 200, 180, 0.14)" : "rgba(17, 16, 20, 0.1)";
		ctx.lineWidth = 1;
		for (let x = 0; x <= gridCols; x++) {
			ctx.beginPath();
			ctx.moveTo(x * cellSize, 0);
			ctx.lineTo(x * cellSize, gridPixelH);
			ctx.stroke();
		}
		for (let y = 0; y <= gridRows; y++) {
			ctx.beginPath();
			ctx.moveTo(0, y * cellSize);
			ctx.lineTo(gridPixelW, y * cellSize);
			ctx.stroke();
		}
		drawCustomMapGrids(ctx, customGrids, cellSize, {
			selectedId: tool === "grids" ? selectedCustomGridId : null,
			showLabels: true,
			showHandles: tool === "grids"
		});
		drawFogOfWarLayer(ctx, fog, gridCols, gridRows, cellSize, {
			viewerRole: "GM",
			isDarkMode
		});
		if (hoverCell && tool !== null && tool !== "grids") {
			ctx.strokeStyle = tool === "fog" ? "#8D54CF" : "#D99A32";
			ctx.lineWidth = 2;
			ctx.strokeRect(hoverCell.x * cellSize + 1, hoverCell.y * cellSize + 1, 40, 40);
		}
		ctx.fillStyle = isDarkMode ? "#A99E8D" : "#64748b";
		ctx.font = "10px \"JetBrains Mono\", monospace";
		ctx.textAlign = "center";
		for (let x = 0; x < gridCols; x++) ctx.fillText(getColumnLabel(x), x * cellSize + cellSize / 2, -6);
		ctx.textAlign = "right";
		for (let y = 0; y < gridRows; y++) ctx.fillText(String(y + 1), -6, y * cellSize + cellSize / 2 + 3);
		ctx.restore();
	}, [
		gridCols,
		gridRows,
		terrain,
		fog,
		zoom,
		pan,
		containerWidth,
		isDarkMode,
		previewCells,
		hoverCell,
		tool,
		brushTerrain,
		bgImageEl,
		backgroundOpacity,
		backgroundFit,
		backgroundOffsetX,
		backgroundOffsetY,
		backgroundScale,
		customGrids,
		selectedCustomGridId
	]);
	function clientToBoardPx(clientX, clientY) {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return null;
		const rect = canvas.getBoundingClientRect();
		const width = container.clientWidth || containerWidth;
		const height = getCanvasHeight(width, gridRows);
		const gridPixelW = gridCols * cellSize;
		const gridPixelH = gridRows * cellSize;
		const offsetX = Math.max(18, (width - gridPixelW * zoom) / 2) + pan.x;
		const offsetY = Math.max(22, (height - gridPixelH * zoom) / 2) + pan.y;
		return {
			x: (clientX - rect.left - offsetX) / zoom,
			y: (clientY - rect.top - offsetY) / zoom
		};
	}
	function clientToGridCell(clientX, clientY) {
		const boardPt = clientToBoardPx(clientX, clientY);
		if (!boardPt) return null;
		const gx = Math.floor(boardPt.x / cellSize);
		const gy = Math.floor(boardPt.y / cellSize);
		if (gx < 0 || gy < 0 || gx >= gridCols || gy >= gridRows) return null;
		return {
			x: gx,
			y: gy
		};
	}
	function paintSingleCell(cell, paintType) {
		const key = `${cell.x},${cell.y}`;
		setTerrain((prev) => {
			if ((prev[key] ?? "none") === paintType) return prev;
			strokeModifiedRef.current = true;
			const next = { ...prev };
			if (paintType === "none") delete next[key];
			else next[key] = paintType;
			return next;
		});
	}
	function paintSingleFogCell(cell, hidden) {
		const key = `${cell.x},${cell.y}`;
		setFog((prev) => {
			if (Boolean(prev[key]) === hidden) return prev;
			const next = { ...prev };
			if (hidden) next[key] = true;
			else delete next[key];
			return next;
		});
	}
	function handleCoverAllFog() {
		const allKeys = getMainGridAllCellKeys(gridCols, gridRows);
		setFog(applyFogToCellKeys({}, allKeys, true));
		showStatus("Covered the entire map in Fog of War.");
	}
	function handleClearAllFog() {
		setFog({});
		showStatus("Removed Fog of War from the entire map.");
	}
	function handleSetGridFog(keys, hidden, label) {
		if (keys.length === 0) return;
		setFog((prev) => applyFogToCellKeys(prev, keys, hidden));
		showStatus(hidden ? `Covered "${label}" with Fog of War.` : `Removed Fog of War from "${label}".`);
	}
	function handlePointerDown(e) {
		try {
			e.currentTarget.setPointerCapture?.(e.pointerId);
		} catch {}
		activePointersRef.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		if (activePointersRef.current.size >= 2) {
			const pts = Array.from(activePointersRef.current.values());
			const metrics = computePinchMetrics(pts[0], pts[1]);
			pinchStartRef.current = {
				distance: metrics.distance,
				centerX: metrics.centerX,
				centerY: metrics.centerY,
				zoom,
				panX: pan.x,
				panY: pan.y
			};
			if (isDrawingRef.current) {
				if (preStrokeTerrainRef.current) {
					setTerrain(preStrokeTerrainRef.current);
					preStrokeTerrainRef.current = null;
					strokeModifiedRef.current = false;
				}
				if (preStrokeFogRef.current) {
					setFog(preStrokeFogRef.current);
					preStrokeFogRef.current = null;
				}
			}
			isDrawingRef.current = false;
			primaryPointerIdRef.current = null;
			panStartRef.current = null;
			customGridDragRef.current = null;
			setDragStartCell(null);
			setDragEndCell(null);
			return;
		}
		primaryPointerIdRef.current = e.pointerId;
		if (isFreeRoamMode(tool)) {
			panStartRef.current = {
				clientX: e.clientX,
				clientY: e.clientY,
				originX: pan.x,
				originY: pan.y
			};
			return;
		}
		if (tool === "grids") {
			const boardPt = clientToBoardPx(e.clientX, e.clientY);
			if (boardPt) {
				const hit = hitTestCustomMapGrid(boardPt.x, boardPt.y, customGrids, cellSize, getPointerHitRadius(e.pointerType, 13) / Math.max(.4, zoom));
				if (hit) {
					setSelectedCustomGridId(hit.grid.id);
					customGridDragRef.current = {
						kind: hit.handle === "se" ? "resize" : "move",
						gridId: hit.grid.id,
						startClientX: e.clientX,
						startClientY: e.clientY,
						startX: hit.grid.x,
						startY: hit.grid.y,
						originBoardX: hit.grid.x * cellSize,
						originBoardY: hit.grid.y * cellSize,
						cellScale: hit.grid.cellScale
					};
					return;
				}
			}
			return;
		}
		const cell = clientToGridCell(e.clientX, e.clientY);
		if (!cell) return;
		setHoverCell(cell);
		if (tool === "fog") {
			isDrawingRef.current = true;
			preStrokeFogRef.current = { ...fog };
			paintSingleFogCell(cell, fogPaintMode === "hide");
			return;
		}
		if (tool === "fill") {
			const targetTerrain = brushTerrain;
			const cells = getFloodFillCells(cell, gridCols, gridRows, terrain, targetTerrain);
			if (cells.length > 0) {
				pushUndoSnapshot({ ...terrain });
				setTerrain((prev) => {
					const next = { ...prev };
					for (const c of cells) {
						const key = `${c.x},${c.y}`;
						if (targetTerrain === "none") delete next[key];
						else next[key] = targetTerrain;
					}
					return next;
				});
			}
			return;
		}
		if (tool === "brush" || tool === "erase") {
			isDrawingRef.current = true;
			strokeModifiedRef.current = false;
			preStrokeTerrainRef.current = { ...terrain };
			paintSingleCell(cell, tool === "erase" ? "none" : brushTerrain);
			return;
		}
		if (tool === "room" || tool === "rect" || tool === "line") {
			isDrawingRef.current = true;
			setDragStartCell(cell);
			setDragEndCell(cell);
		}
	}
	function handlePointerMove(e) {
		if (activePointersRef.current.has(e.pointerId)) activePointersRef.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
			const pts = Array.from(activePointersRef.current.values());
			const metrics = computePinchMetrics(pts[0], pts[1]);
			const next = computePinchZoomAndPan({
				startDistance: pinchStartRef.current.distance,
				currentDistance: metrics.distance,
				startCenterX: pinchStartRef.current.centerX,
				startCenterY: pinchStartRef.current.centerY,
				currentCenterX: metrics.centerX,
				currentCenterY: metrics.centerY,
				startZoom: pinchStartRef.current.zoom,
				startPanX: pinchStartRef.current.panX,
				startPanY: pinchStartRef.current.panY,
				minZoom: .45,
				maxZoom: 2.2
			});
			setZoom(next.zoom);
			setPan({
				x: next.panX,
				y: next.panY
			});
			return;
		}
		if (primaryPointerIdRef.current !== null && e.pointerId !== primaryPointerIdRef.current) return;
		if (isFreeRoamMode(tool) && panStartRef.current) {
			const dx = e.clientX - panStartRef.current.clientX;
			const dy = e.clientY - panStartRef.current.clientY;
			setPan({
				x: panStartRef.current.originX + dx,
				y: panStartRef.current.originY + dy
			});
			return;
		}
		if (tool === "grids" && customGridDragRef.current) {
			const drag = customGridDragRef.current;
			if (drag.kind === "move") {
				const dxSq = (e.clientX - drag.startClientX) / (cellSize * zoom);
				const dySq = (e.clientY - drag.startClientY) / (cellSize * zoom);
				const snappedX = Math.round((drag.startX + dxSq) * 4) / 4;
				const snappedY = Math.round((drag.startY + dySq) * 4) / 4;
				handleUpdateCustomGrid(drag.gridId, {
					x: +Math.max(-4, Math.min(34, snappedX)).toFixed(2),
					y: +Math.max(-4, Math.min(28, snappedY)).toFixed(2)
				});
			} else {
				const boardPt = clientToBoardPx(e.clientX, e.clientY);
				if (boardPt) {
					const sqPx = Math.max(4, cellSize * drag.cellScale);
					const nextCols = Math.max(2, Math.min(36, Math.round((boardPt.x - drag.originBoardX) / sqPx)));
					const nextRows = Math.max(2, Math.min(30, Math.round((boardPt.y - drag.originBoardY) / sqPx)));
					handleUpdateCustomGrid(drag.gridId, {
						cols: nextCols,
						rows: nextRows
					});
				}
			}
			return;
		}
		const cell = clientToGridCell(e.clientX, e.clientY);
		setHoverCell(cell);
		if (!cell || !isDrawingRef.current) return;
		if (tool === "fog") paintSingleFogCell(cell, fogPaintMode === "hide");
		else if (tool === "brush" || tool === "erase") paintSingleCell(cell, tool === "erase" ? "none" : brushTerrain);
		else if (tool === "room" || tool === "rect" || tool === "line") setDragEndCell(cell);
	}
	function finalizeStroke(e) {
		if (e) {
			activePointersRef.current.delete(e.pointerId);
			try {
				e.currentTarget.releasePointerCapture?.(e.pointerId);
			} catch {}
		} else activePointersRef.current.clear();
		if (pinchStartRef.current) {
			if (activePointersRef.current.size < 2) pinchStartRef.current = null;
			primaryPointerIdRef.current = null;
			return;
		}
		primaryPointerIdRef.current = null;
		if (customGridDragRef.current) {
			customGridDragRef.current = null;
			return;
		}
		if (panStartRef.current) {
			panStartRef.current = null;
			return;
		}
		if (!isDrawingRef.current) return;
		isDrawingRef.current = false;
		if (tool === "fog") {
			preStrokeFogRef.current = null;
			return;
		}
		if (tool === "brush" || tool === "erase") {
			if (strokeModifiedRef.current && preStrokeTerrainRef.current) pushUndoSnapshot(preStrokeTerrainRef.current);
			preStrokeTerrainRef.current = null;
			strokeModifiedRef.current = false;
			return;
		}
		if ((tool === "room" || tool === "rect" || tool === "line") && dragStartCell && dragEndCell) {
			const cells = tool === "line" ? getLineCells(dragStartCell, dragEndCell) : tool === "room" ? getRectBorderCells(dragStartCell, dragEndCell) : getRectFillCells(dragStartCell, dragEndCell);
			if (cells.length > 0) {
				pushUndoSnapshot({ ...terrain });
				setTerrain((prev) => {
					const next = { ...prev };
					for (const c of cells) {
						const key = `${c.x},${c.y}`;
						if (brushTerrain === "none") delete next[key];
						else next[key] = brushTerrain;
					}
					return next;
				});
			}
			setDragStartCell(null);
			setDragEndCell(null);
		}
	}
	async function handleSaveMap(saveAsNew = false) {
		const cleanName = mapName.trim() || "Untitled Battlemap";
		const targetCampaignId = assignedCampaignId || selectedCampaignId || campaigns[0]?.id || void 0;
		const bgFields = {
			backgroundImageUrl: backgroundImageUrl ?? "",
			backgroundFileName: backgroundFileName ?? "",
			backgroundFileType: backgroundImageUrl ? backgroundFileType : void 0,
			backgroundOpacity: backgroundImageUrl ? backgroundOpacity : void 0,
			backgroundFit: backgroundImageUrl ? backgroundFit : void 0,
			backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : void 0,
			backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : void 0,
			backgroundScale: backgroundImageUrl ? backgroundScale : void 0
		};
		setSaving(true);
		try {
			if (editingMapId && !saveAsNew) {
				const updated = await onUpdateMap(editingMapId, {
					name: cleanName,
					description: mapDescription.trim() || "Custom campaign battlemap",
					gridCols,
					gridRows,
					terrain,
					fog,
					campaignId: targetCampaignId,
					visibleToPlayers,
					stagedMonsters,
					customGrids,
					...bgFields
				});
				if (updated) {
					const campLabel = campaigns.find((c) => c.id === updated.campaignId)?.name;
					showStatus(campLabel ? `Updated "${updated.name}" in campaign "${campLabel}" (${totalOnDeckCount(stagedMonsters)} monsters on deck).` : `Updated "${updated.name}" in your Map Library.`);
				}
			} else {
				const created = await onCreateMap({
					name: cleanName,
					description: mapDescription.trim() || "Custom campaign battlemap",
					gridCols,
					gridRows,
					terrain,
					fog,
					campaignId: targetCampaignId,
					visibleToPlayers,
					stagedMonsters,
					customGrids,
					backgroundImageUrl: backgroundImageUrl || void 0,
					backgroundFileName: backgroundFileName || void 0,
					backgroundFileType: backgroundImageUrl ? backgroundFileType : void 0,
					backgroundOpacity: backgroundImageUrl ? backgroundOpacity : void 0,
					backgroundFit: backgroundImageUrl ? backgroundFit : void 0,
					backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : void 0,
					backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : void 0,
					backgroundScale: backgroundImageUrl ? backgroundScale : void 0
				});
				if (created) {
					setEditingMapId(created.id);
					const campLabel = campaigns.find((c) => c.id === created.campaignId)?.name;
					showStatus(campLabel ? `Saved "${created.name}" and placed it in "${campLabel}" (${totalOnDeckCount(stagedMonsters)} monsters on deck).` : `Saved "${created.name}" to your Map Library.`);
				}
			}
		} finally {
			setSaving(false);
		}
	}
	async function handleSaveAndPushToTable() {
		const cleanName = mapName.trim() || "Untitled Battlemap";
		const targetCampaignId = assignedCampaignId || selectedCampaignId || campaigns[0]?.id || void 0;
		const targetCampaign = campaigns.find((c) => c.id === targetCampaignId);
		const bgFields = {
			backgroundImageUrl: backgroundImageUrl || void 0,
			backgroundFileName: backgroundFileName || void 0,
			backgroundFileType: backgroundImageUrl ? backgroundFileType : void 0,
			backgroundOpacity: backgroundImageUrl ? backgroundOpacity : void 0,
			backgroundFit: backgroundImageUrl ? backgroundFit : void 0,
			backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : void 0,
			backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : void 0,
			backgroundScale: backgroundImageUrl ? backgroundScale : void 0
		};
		setSaving(true);
		try {
			let resolvedId = editingMapId ?? void 0;
			if (editingMapId) await onUpdateMap(editingMapId, {
				name: cleanName,
				description: mapDescription.trim() || "Custom campaign battlemap",
				gridCols,
				gridRows,
				terrain,
				fog,
				campaignId: targetCampaignId,
				visibleToPlayers,
				stagedMonsters,
				customGrids,
				backgroundImageUrl: backgroundImageUrl ?? "",
				backgroundFileName: backgroundFileName ?? "",
				backgroundFileType: backgroundImageUrl ? backgroundFileType : void 0,
				backgroundOpacity: backgroundImageUrl ? backgroundOpacity : void 0,
				backgroundFit: backgroundImageUrl ? backgroundFit : void 0,
				backgroundOffsetX: backgroundImageUrl ? backgroundOffsetX : void 0,
				backgroundOffsetY: backgroundImageUrl ? backgroundOffsetY : void 0,
				backgroundScale: backgroundImageUrl ? backgroundScale : void 0
			});
			else {
				const created = await onCreateMap({
					name: cleanName,
					description: mapDescription.trim() || "Custom campaign battlemap",
					gridCols,
					gridRows,
					terrain,
					fog,
					campaignId: targetCampaignId,
					visibleToPlayers,
					stagedMonsters,
					customGrids,
					...bgFields
				});
				if (created) {
					setEditingMapId(created.id);
					resolvedId = created.id;
				}
			}
			await onPushMapToCampaign({
				id: resolvedId,
				name: cleanName,
				gridCols,
				gridRows,
				terrain,
				fog,
				visibleToPlayers,
				stagedMonsters,
				customGrids,
				...bgFields
			}, targetCampaign);
		} finally {
			setSaving(false);
		}
	}
	function handleExportJson() {
		const cleanName = mapName.trim() || "battlemap";
		const blob = new Blob([JSON.stringify({
			name: cleanName,
			description: mapDescription,
			gridCols,
			gridRows,
			terrain,
			fog,
			customGrids,
			backgroundImageUrl,
			backgroundFileName,
			backgroundFileType,
			backgroundOpacity,
			backgroundFit,
			backgroundOffsetX,
			backgroundOffsetY,
			backgroundScale
		}, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
		a.click();
		URL.revokeObjectURL(url);
	}
	function handleImportJsonFile(e) {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			try {
				const parsed = JSON.parse(String(reader.result || "{}"));
				if (!parsed || typeof parsed.terrain !== "object") {
					showStatus("Invalid map JSON: missing terrain object.");
					return;
				}
				pushUndoSnapshot({ ...terrain });
				setEditingMapId(null);
				setMapName(String(parsed.name || file.name.replace(/\.json$/i, "")));
				setMapDescription(String(parsed.description || "Imported map blueprint"));
				const nextCols = Math.max(8, Math.min(36, Number(parsed.gridCols) || 16));
				const nextRows = Math.max(8, Math.min(30, Number(parsed.gridRows) || 12));
				setGridCols(nextCols);
				setGridRows(nextRows);
				setCustomColsInput(nextCols);
				setCustomRowsInput(nextRows);
				setTerrain(parsed.terrain);
				setFog(sanitizeFogRecord(parsed.fog, nextCols, nextRows));
				const importedGrids = sanitizeCustomMapGrids(parsed.customGrids);
				setCustomGrids(importedGrids);
				setSelectedCustomGridId(importedGrids[0]?.id ?? null);
				setBackgroundImageUrl(typeof parsed.backgroundImageUrl === "string" ? parsed.backgroundImageUrl : void 0);
				setBackgroundFileName(typeof parsed.backgroundFileName === "string" ? parsed.backgroundFileName : void 0);
				setBackgroundFileType(parsed.backgroundFileType === "image" || parsed.backgroundFileType === "pdf" ? parsed.backgroundFileType : void 0);
				setBackgroundOpacity(typeof parsed.backgroundOpacity === "number" ? Math.max(.1, Math.min(1, parsed.backgroundOpacity)) : .85);
				setBackgroundFit(parsed.backgroundFit === "contain" || parsed.backgroundFit === "cover" || parsed.backgroundFit === "stretch" ? parsed.backgroundFit : "stretch");
				setBackgroundOffsetX(typeof parsed.backgroundOffsetX === "number" && Number.isFinite(parsed.backgroundOffsetX) ? parsed.backgroundOffsetX : 0);
				setBackgroundOffsetY(typeof parsed.backgroundOffsetY === "number" && Number.isFinite(parsed.backgroundOffsetY) ? parsed.backgroundOffsetY : 0);
				setBackgroundScale(typeof parsed.backgroundScale === "number" && Number.isFinite(parsed.backgroundScale) ? clampBackgroundScale(parsed.backgroundScale) : 1);
				bgPdfFileRef.current = null;
				setPdfPageCount(0);
				setPdfPageNumber(1);
				hasAutoFittedRef.current = null;
				showStatus(`Imported "${parsed.name || file.name}" into the Map Editor.`);
			} catch {
				showStatus("Could not parse map JSON file.");
			}
		};
		reader.readAsText(file);
		e.target.value = "";
	}
	const filteredSavedMaps = (0, import_react.useMemo)(() => {
		if (libraryFilterCampaignId === "all") return savedMaps;
		if (libraryFilterCampaignId === "unassigned") return savedMaps.filter((m) => !m.campaignId);
		return savedMaps.filter((m) => m.campaignId === libraryFilterCampaignId);
	}, [savedMaps, libraryFilterCampaignId]);
	const obstacleCount = Object.keys(terrain).length;
	const foggedTileCount = Object.values(fog).filter(Boolean).length;
	const mainGridAllKeys = (0, import_react.useMemo)(() => getMainGridAllCellKeys(gridCols, gridRows), [gridCols, gridRows]);
	const mainGridFogStats = (0, import_react.useMemo)(() => getFogStatsForKeys(fog, mainGridAllKeys), [fog, mainGridAllKeys]);
	const assignedCampaign = campaigns.find((c) => c.id === assignedCampaignId) ?? campaigns[0];
	const stagedTotal = totalOnDeckCount(stagedMonsters);
	const toolButtons = [
		{
			id: "brush",
			label: "Brush",
			shortLabel: "Brush",
			icon: Brush
		},
		{
			id: "room",
			label: "Room Box",
			shortLabel: "Room",
			icon: SquareDashed
		},
		{
			id: "rect",
			label: "Fill Box",
			shortLabel: "Fill Box",
			icon: Square
		},
		{
			id: "line",
			label: "Line",
			shortLabel: "Line",
			icon: Minus
		},
		{
			id: "fill",
			label: "Bucket Fill",
			shortLabel: "Bucket",
			icon: PaintBucket
		},
		{
			id: "erase",
			label: "Eraser",
			shortLabel: "Erase",
			icon: Eraser
		},
		{
			id: "fog",
			label: "Fog of War",
			shortLabel: "Fog",
			icon: EyeOff
		},
		{
			id: "grids",
			label: "Custom Grids",
			shortLabel: "Grids",
			icon: Grid2x2
		}
	];
	const selectedCustomGrid = customGrids.find((g) => g.id === selectedCustomGridId) ?? null;
	const customBoundsCheck = computeGridBoundsForCustomGrids(gridCols, gridRows, customGrids);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: editingMapId ? "Editing Saved Map" : "New Blueprint" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: " · "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular",
								children: [
									gridCols,
									"×",
									gridRows,
									" (",
									gridCols * 5,
									"×",
									gridRows * 5,
									" ft)"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: " · "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular",
								children: [obstacleCount, " tiles"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: " · "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular",
								children: [stagedTotal, " on deck"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5",
						children: mapName || "Untitled Battlemap"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:hidden w-full sm:w-auto grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMobilePanel("canvas"),
									className: `min-h-[40px] inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${mobilePanel === "canvas" ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { className: "w-3.5 h-3.5 shrink-0" }), "Canvas"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMobilePanel("monsters"),
									className: `min-h-[40px] inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${mobilePanel === "monsters" ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }),
										"On Deck (",
										stagedTotal,
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMobilePanel("library"),
									className: `min-h-[40px] inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${mobilePanel === "library" ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-3.5 h-3.5 shrink-0" }),
										"Maps (",
										savedMaps.length,
										")"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: bgFileInputRef,
							type: "file",
							"data-testid": "map-background-file-input",
							accept: "image/*,.pdf,application/pdf",
							onChange: handleSelectBackgroundFile,
							className: "hidden"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "add-map-background-btn",
							disabled: bgLoading,
							onClick: () => bgFileInputRef.current?.click(),
							className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors whitespace-nowrap disabled:opacity-50",
							children: [bgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "w-3.5 h-3.5" }), backgroundImageUrl ? "Replace Background" : "Add Background"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleStartBlankMap,
							className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "New Blank Map"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileInputRef,
							type: "file",
							accept: ".json,application/json",
							onChange: handleImportJsonFile,
							className: "hidden"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileInputRef.current?.click(),
							className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), "Import JSON"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleExportJson,
							className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Export"]
						})
					]
				})]
			}),
			statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200",
				children: statusMessage
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${mobilePanel === "canvas" ? "grid" : "hidden lg:grid"} grid-cols-1 lg:grid-cols-12 gap-4 items-start`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
								children: toolButtons.map((tb) => {
									const Icon = tb.icon;
									const active = tool === tb.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": `map-tool-${tb.id}`,
										"aria-pressed": active,
										title: active ? `${tb.label} selected — tap again to deselect and free-roam` : `Select ${tb.label}`,
										onClick: () => setTool((prev) => toggleMapEditorTool(prev, tb.id)),
										className: `min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${active ? "bg-rose-700 text-white border-rose-500 ring-1 ring-[#D99A32]/60" : "bg-slate-100 text-slate-700 border-transparent hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: tb.label
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sm:hidden",
												children: tb.shortLabel
											})
										]
									}, tb.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between sm:justify-end gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Undo map edit",
										disabled: undoStack.length === 0,
										onClick: handleUndo,
										className: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Redo map edit",
										disabled: redoStack.length === 0,
										onClick: handleRedo,
										className: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Redo2, { className: "w-4 h-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Zoom out canvas",
											onClick: () => setZoom((z) => Math.max(.4, +(z - .15).toFixed(2))),
											className: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-xs w-11 text-center",
											children: [Math.round(zoom * 100), "%"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Zoom in canvas",
											onClick: () => setZoom((z) => Math.min(1.8, +(z + .15).toFixed(2))),
											className: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => fitCanvasToView(gridCols),
											className: "min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
											children: "Fit"
										})
									]
								})]
							})]
						}),
						tool === "fog" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-label": "Map Editor Fog of War Controls",
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setFogPaintMode("hide"),
											className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${fogPaintMode === "hide" ? "bg-rose-700 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,
											children: "+ Add Fog (Conceal)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setFogPaintMode("reveal"),
											className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${fogPaintMode === "reveal" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,
											children: "− Subtract Fog (Reveal)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-slate-500 dark:text-slate-400 font-mono-tabular",
											children: [
												foggedTileCount,
												"/",
												mainGridFogStats.totalCount,
												" fogged · Saved with map"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleCoverAllFog,
										className: "min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
										children: "Cover Entire Map"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleClearAllFog,
										className: "min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 whitespace-nowrap",
										children: "Reveal Entire Map"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-slate-800 dark:text-slate-200",
										children: [
											"Fog of War by Grid (",
											1 + customGrids.length,
											" ",
											customGrids.length === 0 ? "grid" : "grids",
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-500 dark:text-slate-400",
										children: "Remove or cover Fog of War on each individual grid independently."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-xs bg-slate-400 shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-semibold text-slate-900 dark:text-slate-100 truncate",
														children: "Main Grid"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0",
														children: [
															gridCols,
															"×",
															gridRows
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[11px] font-mono-tabular font-semibold shrink-0 ${mainGridFogStats.anyFogged ? "text-amber-400" : "text-emerald-400"}`,
												children: mainGridFogStats.anyFogged ? `${mainGridFogStats.foggedCount}/${mainGridFogStats.totalCount}` : "Clear"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Remove Fog from Main Grid",
												disabled: !mainGridFogStats.anyFogged,
												onClick: handleClearAllFog,
												className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap",
												children: "Remove Fog"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Cover Fog on Main Grid",
												disabled: mainGridFogStats.allFogged,
												onClick: handleCoverAllFog,
												className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap",
												children: "Cover Fog"
											})]
										})]
									}), customGrids.map((g) => {
										const gKeys = getGridCellKeysForCustomGrid(g, gridCols, gridRows);
										const gStats = getFogStatsForKeys(fog, gKeys);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-2.5 h-2.5 rounded-xs shrink-0",
															style: { backgroundColor: g.color }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-semibold text-slate-900 dark:text-slate-100 truncate",
															children: g.label
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0",
															children: [
																g.cols,
																"×",
																g.rows
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[11px] font-mono-tabular font-semibold shrink-0 ${gStats.anyFogged ? "text-amber-400" : "text-emerald-400"}`,
													children: gStats.anyFogged ? `${gStats.foggedCount}/${gStats.totalCount}` : "Clear"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Remove Fog from ${g.label}`,
													disabled: !gStats.anyFogged,
													onClick: () => handleSetGridFog(gKeys, false, g.label),
													className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-emerald-400/60 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 whitespace-nowrap",
													children: "Remove Fog"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Cover Fog on ${g.label}`,
													disabled: gStats.allFogged || gKeys.length === 0,
													onClick: () => handleSetGridFog(gKeys, true, g.label),
													className: "min-h-[32px] sm:min-h-[28px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap",
													children: "Cover Fog"
												})]
											})]
										}, g.id);
									})]
								})]
							})]
						}),
						(backgroundImageUrl || bgLoading || bgError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "map-background-controls",
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [
									backgroundFileType === "pdf" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[200px]",
										children: bgLoading ? "Rendering background..." : backgroundFileName || "Map Background"
									}),
									backgroundFileType && !bgLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono-tabular text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 shrink-0",
										children: backgroundFileType
									}),
									bgError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-rose-600 dark:text-rose-400 font-medium",
										children: bgError
									})
								]
							}), backgroundImageUrl && !bgLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5",
								children: [
									backgroundFileType === "pdf" && pdfPageCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-1.5 py-0.5",
										"data-testid": "pdf-page-controls",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Previous PDF page",
												disabled: pdfPageNumber <= 1,
												onClick: () => handleChangePdfPage(pdfPageNumber - 1),
												className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular text-[11px] font-semibold px-1 text-slate-700 dark:text-slate-200",
												children: [
													"Page ",
													pdfPageNumber,
													" / ",
													pdfPageCount
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Next PDF page",
												disabled: pdfPageNumber >= pdfPageCount,
												onClick: () => handleChangePdfPage(pdfPageNumber + 1),
												className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "Opacity"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												"aria-label": "Background opacity",
												min: 15,
												max: 100,
												step: 5,
												value: Math.round(backgroundOpacity * 100),
												onChange: (e) => setBackgroundOpacity(Number(e.target.value) / 100),
												className: "w-20 accent-rose-700 cursor-pointer"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular w-8 text-right",
												children: [Math.round(backgroundOpacity * 100), "%"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: "Fit"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": "Background fit mode",
											value: backgroundFit,
											onChange: (e) => setBackgroundFit(e.target.value),
											className: "px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "stretch",
													children: "Stretch to Grid"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "contain",
													children: "Contain"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "cover",
													children: "Cover"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": "map-bg-quick-scale",
										className: "inline-flex items-center gap-1 rounded-lg border border-[#363140] bg-[#1A1820] px-1.5 py-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-medium text-[#A99E8D] pl-1",
												children: "Size"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Shrink map background",
												"data-testid": "map-bg-shrink-btn",
												onClick: () => handleAdjustBackgroundScale(backgroundScale - .05),
												className: "min-h-[26px] min-w-[28px] px-1.5 rounded bg-[#242129] border border-[#363140] hover:border-[#D99A32] font-mono-tabular text-[11px] font-semibold text-[#F1E8D8]",
												children: "−5%"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-label": "Reset map background scale to 100%",
												"data-testid": "map-bg-scale-readout",
												onClick: () => handleAdjustBackgroundScale(1),
												className: "font-mono-tabular text-[11px] font-bold text-[#E8B95C] px-1.5 min-w-[42px] text-center hover:underline",
												title: "Click to reset background scale to 100%",
												children: [Math.round(backgroundScale * 100), "%"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Grow map background",
												"data-testid": "map-bg-grow-btn",
												onClick: () => handleAdjustBackgroundScale(backgroundScale + .05),
												className: "min-h-[26px] min-w-[28px] px-1.5 rounded bg-[#242129] border border-[#363140] hover:border-[#D99A32] font-mono-tabular text-[11px] font-semibold text-[#F1E8D8]",
												children: "+5%"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "align-map-background-btn",
										onClick: handleOpenAlignExistingBackground,
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D99A32]/70 bg-[#2F2A37] text-[#E8B95C] hover:bg-[#363140] font-semibold whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Move, { className: "w-3.5 h-3.5" }), "Align & Resize"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "remove-map-background-btn",
										onClick: handleRemoveBackground,
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-medium whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), "Remove"]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: containerRef,
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: canvasRef,
								"data-testid": "map-editor-canvas",
								onPointerDown: handlePointerDown,
								onPointerMove: handlePointerMove,
								onPointerUp: finalizeStroke,
								onPointerCancel: finalizeStroke,
								onPointerLeave: () => setHoverCell(null),
								className: `block w-full touch-none ${isFreeRoamMode(tool) ? "cursor-grab active:cursor-grabbing" : tool === "grids" ? "cursor-move" : "cursor-crosshair"}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3.5 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1A1820] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-testid": "map-editor-mode-hint",
									children: getMapEditorToolHint(tool, fogPaintMode)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular",
									children: hoverCell ? `Cell ${getColumnLabel(hoverCell.x)}${hoverCell.y + 1}` : `${gridCols}×${gridRows} grid${customGrids.length > 0 ? ` · +${customGrids.length} custom` : ""}${foggedTileCount > 0 ? ` · ${foggedTileCount} fog` : ""}`
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-800 dark:text-slate-200",
									children: "Terrain & Obstacle Brush"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500 dark:text-slate-400",
									children: TERRAIN_PALETTE.find((t) => t.type === brushTerrain)?.label
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
								children: TERRAIN_PALETTE.map((item) => {
									const selected = brushTerrain === item.type && tool !== "erase";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setBrushTerrain(item.type);
											if (tool === "erase" || tool === null) setTool("brush");
										},
										className: `min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${selected ? "border-rose-700 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-3.5 h-3.5 rounded-xs border border-slate-400 shrink-0",
											style: { backgroundColor: item.swatch }
										}), item.shortLabel]
									}, item.type);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Map Size" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Map Editor Size Preset",
										value: MAP_SIZE_PRESETS.some((p) => p.cols === gridCols && p.rows === gridRows) ? `${gridCols}x${gridRows}` : "custom",
										onChange: (e) => {
											if (e.target.value === "custom") return;
											const [c, r] = e.target.value.split("x").map(Number);
											if (c && r) applyGridSize(c, r);
										},
										className: "min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium",
										children: [MAP_SIZE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: `${p.cols}x${p.rows}`,
											children: [
												p.label,
												" (",
												p.cols * 5,
												"×",
												p.rows * 5,
												" ft)"
											]
										}, p.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "custom",
											children: [
												"Custom (",
												gridCols,
												"×",
												gridRows,
												")"
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										applyGridSize(customColsInput, customRowsInput);
									},
									className: "flex items-center gap-1.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 8,
											max: 36,
											"aria-label": "Custom Columns",
											value: customColsInput,
											onChange: (e) => setCustomColsInput(Number(e.target.value) || 16),
											className: "w-14 min-h-[40px] sm:min-h-[34px] px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "×"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 8,
											max: 30,
											"aria-label": "Custom Rows",
											value: customRowsInput,
											onChange: (e) => setCustomRowsInput(Number(e.target.value) || 12),
											className: "w-14 min-h-[40px] sm:min-h-[34px] px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono-tabular"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-rose-700 text-xs font-medium whitespace-nowrap",
											children: "Apply"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleAddPerimeterWalls,
									className: "min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: "Outer Walls + Door"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleClearCanvas,
									className: "min-h-[40px] sm:min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap",
									children: "Clear Canvas"
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden lg:block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-rose-700 dark:text-rose-400" }), "Obstacles & Terrain Palette"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 dark:text-slate-400",
									children: TERRAIN_PALETTE.find((t) => t.type === brushTerrain)?.shortLabel
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: [
									"Structure",
									"Obstacle",
									"Terrain"
								].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-medium text-slate-500 dark:text-slate-400",
										children: group
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1.5",
										children: TERRAIN_PALETTE.filter((item) => item.group === group).map((item) => {
											const selected = brushTerrain === item.type && tool !== "erase";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setBrushTerrain(item.type);
													if (tool === "erase" || tool === null) setTool("brush");
												},
												className: `min-h-[36px] inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition-colors ${selected ? "border-rose-700 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200" : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-3.5 h-3.5 rounded-xs border border-slate-400 shrink-0",
													style: { backgroundColor: item.swatch }
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: item.label
												})]
											}, item.type);
										})
									})]
								}, group))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "editor-custom-grids-card",
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { className: "w-4 h-4 text-[#E8B95C]" }),
											"Custom Area Grids (",
											customGrids.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
										children: "Add multiple grids to span separate rooms, floors, or zones."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "editor-insert-custom-grid-btn",
										onClick: handleInsertCustomGrid,
										className: "min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D99A32] hover:bg-[#E8B95C] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Insert Grid"]
									})]
								}),
								customBoundsCheck.expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleExpandMapForCustomGrids,
									className: "w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2F2A37] border border-[#D99A32]/60 text-[#E8B95C] text-xs font-semibold hover:bg-[#363140]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" }),
										"Expand Map to ",
										customBoundsCheck.gridCols,
										"×",
										customBoundsCheck.gridRows
									]
								}),
								customGrids.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-dashed border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-500 dark:text-slate-400 text-center",
									children: "No custom area grids yet. Click “Insert Grid” to overlay extra grids across multi-area maps."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1 max-h-36 overflow-y-auto pr-0.5",
										children: customGrids.map((g) => {
											const isSelected = g.id === selectedCustomGridId;
											const gKeys = getGridCellKeysForCustomGrid(g, gridCols, gridRows);
											const gStats = getFogStatsForKeys(fog, gKeys);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${isSelected ? "border-[#D99A32] bg-[#2F2A37] text-[#F1E8D8]" : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1A1820] text-slate-700 dark:text-slate-300"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setSelectedCustomGridId(g.id);
														setTool("grids");
													},
													className: "flex items-center gap-2 min-w-0 flex-1 text-left",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-3 h-3 rounded-xs shrink-0 border border-black/40",
															style: { backgroundColor: g.color }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate font-semibold",
															children: g.label
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-[10px] opacity-75 shrink-0",
															children: [
																g.cols,
																"×",
																g.rows
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 shrink-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": gStats.anyFogged ? `Sidebar Remove Fog from ${g.label}` : `Sidebar Cover Fog on ${g.label}`,
															onClick: () => handleSetGridFog(gKeys, !gStats.anyFogged, g.label),
															className: `h-7 px-1.5 inline-flex items-center justify-center rounded border text-[10px] font-semibold whitespace-nowrap ${gStats.anyFogged ? "border-emerald-500/60 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60" : "border-[#363140] bg-[#242129] text-[#D4C8B4] hover:bg-[#363140]"}`,
															children: gStats.anyFogged ? "Unfog" : "Fog"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Toggle ${g.label} visibility`,
															onClick: () => handleUpdateCustomGrid(g.id, { visible: g.visible === false }),
															className: "w-7 h-7 inline-flex items-center justify-center rounded hover:bg-slate-200/50 dark:hover:bg-[#242129]",
															children: g.visible === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Duplicate ${g.label}`,
															onClick: () => handleDuplicateCustomGrid(g),
															className: "w-7 h-7 inline-flex items-center justify-center rounded hover:bg-slate-200/50 dark:hover:bg-[#242129]",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Delete ${g.label}`,
															onClick: () => handleDeleteCustomGrid(g.id),
															className: "w-7 h-7 inline-flex items-center justify-center rounded text-rose-500 hover:bg-rose-950/40",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})
													]
												})]
											}, g.id);
										})
									}), selectedCustomGrid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-[#363140] bg-[#1A1820] p-2.5 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-[#A99E8D]",
													children: "Area Label"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													"aria-label": "Editor Custom Grid Label",
													value: selectedCustomGrid.label,
													onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { label: e.target.value }),
													className: "mt-1 w-full min-h-[34px] px-2.5 py-1 rounded-lg border border-[#363140] bg-[#242129] text-xs text-[#F1E8D8]"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#A99E8D]",
														children: "Cols"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 2,
														max: 36,
														value: selectedCustomGrid.cols,
														onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { cols: Math.max(2, Math.min(36, Math.round(Number(e.target.value) || selectedCustomGrid.cols))) }),
														className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#A99E8D]",
														children: "Rows"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 2,
														max: 30,
														value: selectedCustomGrid.rows,
														onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { rows: Math.max(2, Math.min(30, Math.round(Number(e.target.value) || selectedCustomGrid.rows))) }),
														className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#A99E8D]",
														children: "X (sq)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														step: .25,
														value: selectedCustomGrid.x,
														onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { x: +(Number(e.target.value) || 0).toFixed(2) }),
														className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#A99E8D]",
														children: "Y (sq)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														step: .25,
														value: selectedCustomGrid.y,
														onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { y: +(Number(e.target.value) || 0).toFixed(2) }),
														className: "mt-1 w-full min-h-[34px] px-2 py-1 rounded-lg border border-[#363140] bg-[#242129] font-mono-tabular text-xs text-[#F1E8D8]"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-[11px] text-[#D4C8B4]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cell Scale" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular text-[#E8B95C]",
														children: [selectedCustomGrid.cellScale.toFixed(2), "×"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "range",
													min: 50,
													max: 250,
													step: 5,
													value: Math.round(selectedCustomGrid.cellScale * 100),
													onChange: (e) => handleUpdateCustomGrid(selectedCustomGrid.id, { cellScale: +(Number(e.target.value) / 100).toFixed(2) }),
													className: "mt-1 w-full accent-[#D99A32] cursor-pointer"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-1.5",
												children: CUSTOM_GRID_COLORS.map((hex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Set area grid color ${hex}`,
													onClick: () => handleUpdateCustomGrid(selectedCustomGrid.id, { color: hex }),
													className: `w-5 h-5 rounded border-2 ${selectedCustomGrid.color === hex ? "border-white scale-110" : "border-[#111014]"}`,
													style: { backgroundColor: hex }
												}, hex))
											})
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
									children: "Save & Add to Campaign"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
									children: "Attach this map to a campaign so you can launch it directly onto that party's battlemap."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "Map Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: mapName,
										onChange: (e) => setMapName(e.target.value),
										placeholder: "e.g. Goblin Ambush Gorge",
										className: "mt-1 w-full min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "Campaign Placement"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: assignedCampaignId || campaigns[0]?.id || "",
										onChange: (e) => setAssignedCampaignId(e.target.value),
										className: "mt-1 w-full min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm",
										children: [campaigns.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Create a campaign first"
										}), campaigns.map((camp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: camp.id,
											children: [
												camp.name,
												" (",
												SYSTEM_SHORT_LABELS[camp.system],
												")"
											]
										}, camp.id))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "DM Notes / Encounter Description"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										value: mapDescription,
										onChange: (e) => setMapDescription(e.target.value),
										placeholder: "Lighting, ambush triggers, locked door DCs, or hazards...",
										className: "mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold text-slate-800 dark:text-slate-200",
										children: "Player Map Access"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-slate-500 dark:text-slate-400",
										children: visibleToPlayers ? "Joined players can view this map (Fog of War still hides tiles)." : "Hidden from players until you allow it."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setVisibleToPlayers((v) => !v),
										className: `min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${visibleToPlayers ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200" : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"}`,
										children: visibleToPlayers ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Allowed"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), "DM Only"] })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: saving,
											onClick: () => handleSaveMap(false),
											className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors disabled:opacity-50 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), editingMapId ? "Save Changes" : "Save Map"]
										}), editingMapId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: saving,
											onClick: () => handleSaveMap(true),
											className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Save Copy"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: saving,
											onClick: handleSaveAndPushToTable,
											className: "min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold transition-colors disabled:opacity-50 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Save & Launch"]
										})]
									}), editingMapId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: saving,
										onClick: handleSaveAndPushToTable,
										className: "w-full min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold transition-colors disabled:opacity-50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }),
											"Save & Load on",
											" ",
											campaigns.find((c) => c.id === assignedCampaignId)?.name ? `${campaigns.find((c) => c.id === assignedCampaignId).name} Table` : "Active Combat Table"
										]
									})]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Map On Deck Monsters & Codex Search",
				className: `${mobilePanel === "monsters" ? "grid" : "hidden lg:grid"} grid-cols-1 lg:grid-cols-12 gap-4 items-start`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-semibold text-slate-900 dark:text-slate-100",
							children: "On Deck for This Map"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Monsters staged here save with this map and load ready to place on the Combat Table."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-xs font-semibold text-rose-700 dark:text-rose-400 whitespace-nowrap shrink-0",
							children: [stagedTotal, " staged"]
						})]
					}), stagedMonsters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-6 px-3 text-center rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400",
						children: "No creatures staged yet. Search the Monster Codex to add enemies “on deck” for this encounter map."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-slate-100 dark:divide-slate-800",
						children: stagedMonsters.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-2.5 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "w-2.5 h-2.5 rounded-full shrink-0",
										style: { backgroundColor: m.color }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-semibold text-slate-900 dark:text-slate-100 truncate",
										children: m.name
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-500 dark:text-slate-400 font-mono-tabular mt-0.5",
									children: [
										m.entryKind === "npc" ? "NPC · " : "",
										m.crOrLevel,
										" · AC ",
										m.ac,
										" · HP ",
										m.hpMax,
										" · ",
										m.size,
										" ·",
										" ",
										SYSTEM_SHORT_LABELS[m.system]
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Decrease ${m.name} quantity`,
										onClick: () => setStagedMonsters((prev) => updateOnDeckQuantity(prev, m.monsterId, -1)),
										className: "min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
										children: "−"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "w-7 text-center font-mono-tabular text-xs font-semibold text-slate-900 dark:text-slate-100",
										children: ["×", m.quantity]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Increase ${m.name} quantity`,
										onClick: () => setStagedMonsters((prev) => updateOnDeckQuantity(prev, m.monsterId, 1)),
										className: "min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular hover:bg-slate-100 dark:hover:bg-slate-800",
										children: "+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Remove ${m.name} from On Deck`,
										onClick: () => setStagedMonsters((prev) => removeMonsterFromOnDeck(prev, m.monsterId)),
										className: "min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded text-slate-400 hover:text-rose-700 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}, m.monsterId))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "tablist",
						"aria-label": "Map Codex Selector",
						className: "grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#2F2A37] border border-slate-200 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": codexTab === "creatures",
							onClick: () => setCodexTab("creatures"),
							className: `min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${codexTab === "creatures" ? "bg-rose-700 text-white shadow-xs" : "text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Creature" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": codexTab === "npcs",
							onClick: () => setCodexTab("npcs"),
							className: `min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${codexTab === "npcs" ? "bg-slate-900 dark:bg-sky-700 text-white shadow-xs" : "text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add NPC" })]
						})]
					}), codexTab === "creatures" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonsterCodexSearchPanel, {
						defaultSystem: assignedCampaign?.system ?? "5e-2024",
						campaignName: assignedCampaign?.name,
						onDeckMonsters: stagedMonsters,
						onStageMonster: (staged) => setStagedMonsters((prev) => addMonsterToOnDeck(prev, staged, 1)),
						mode: "embedded"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NpcCodexSearchPanel, {
						defaultSystem: assignedCampaign?.system ?? "5e-2024",
						campaignName: assignedCampaign?.name,
						onDeckMonsters: stagedMonsters,
						onStageNpc: (staged) => setStagedMonsters((prev) => addMonsterToOnDeck(prev, staged, 1)),
						mode: "embedded"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: `${mobilePanel === "library" ? "block" : "hidden lg:block"} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100",
							children: "Saved Maps & Campaign Library"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Tap any map to edit on mobile or desktop, reassign it to a campaign, or load it directly onto a Combat Table."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible no-scrollbar pb-0.5 lg:pb-0",
						children: [campaigns.map((camp) => {
							const count = savedMaps.filter((m) => m.campaignId === camp.id).length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setLibraryFilterCampaignId(camp.id),
								className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${libraryFilterCampaignId === camp.id ? "bg-rose-700 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,
								children: [
									camp.name,
									" (",
									count,
									")"
								]
							}, camp.id);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setLibraryFilterCampaignId("all"),
							className: `min-h-[38px] sm:min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${libraryFilterCampaignId === "all" ? "bg-rose-700 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,
							children: [
								"All Campaigns (",
								savedMaps.length,
								")"
							]
						})]
					})]
				}), filteredSavedMaps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-8 text-center text-sm text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl",
					children: "No maps assigned here yet. Create a map above and choose a campaign to add it."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
					children: filteredSavedMaps.map((m) => {
						const linkedCamp = campaigns.find((c) => c.id === m.campaignId);
						const isCurrent = editingMapId === m.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-colors ${isCurrent ? "border-rose-600 dark:border-rose-500 bg-rose-50/30 dark:bg-rose-950/20" : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#1A1820]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniMapPreview, {
										map: m,
										isDarkMode
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-slate-500 dark:text-slate-400 truncate",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular",
														children: [
															m.gridCols,
															"×",
															m.gridRows
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: " · "
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: linkedCamp ? linkedCamp.name : "Shared Library" }),
													m.backgroundImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: " · "
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular text-sky-700 dark:text-sky-400",
														children: m.backgroundFileType === "pdf" ? "PDF BG" : "Image BG"
													})] }),
													m.stagedMonsters && totalOnDeckCount(m.stagedMonsters) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: " · "
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular text-rose-700 dark:text-rose-400",
														children: [totalOnDeckCount(m.stagedMonsters), " on deck"]
													})] })
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold text-sm text-slate-900 dark:text-slate-100 truncate mt-0.5",
												children: m.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Delete map ${m.name}`,
											onClick: async () => {
												await onDeleteMap(m.id);
												if (editingMapId === m.id) setEditingMapId(null);
											},
											className: "w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-slate-200/70 dark:hover:bg-slate-800 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400 line-clamp-2",
										children: m.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block flex-1 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "sr-only",
												children: ["Assign campaign for ", m.name]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: m.campaignId ?? campaigns[0]?.id ?? "",
												onChange: (e) => onUpdateMap(m.id, { campaignId: e.target.value || campaigns[0]?.id }),
												className: "w-full min-h-[38px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs",
												children: campaigns.map((camp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: camp.id,
													children: ["Campaign: ", camp.name]
												}, camp.id))
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onUpdateMap(m.id, { visibleToPlayers: !(m.visibleToPlayers !== false) }),
											className: `min-h-[38px] sm:min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${m.visibleToPlayers !== false ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200" : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"}`,
											children: m.visibleToPlayers !== false ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Players"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), "DM Only"] })
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleLoadMapForEditing(m),
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brush, { className: "w-3.5 h-3.5" }), "Edit Map"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPushMapToCampaign(m, linkedCamp),
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Load Table"]
								})]
							})]
						}, m.id);
					})
				})]
			}),
			pendingBgAlign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapBackgroundAlignModal, {
				imageUrl: pendingBgAlign.dataUrl,
				fileName: pendingBgAlign.fileName,
				fileType: pendingBgAlign.fileType,
				imageWidth: pendingBgAlign.width,
				imageHeight: pendingBgAlign.height,
				initialGridCols: pendingBgAlign.initialGridCols,
				initialGridRows: pendingBgAlign.initialGridRows,
				initialFit: pendingBgAlign.initialFit,
				initialOpacity: pendingBgAlign.initialOpacity,
				initialOffsetX: pendingBgAlign.initialOffsetX,
				initialOffsetY: pendingBgAlign.initialOffsetY,
				initialScale: pendingBgAlign.initialScale,
				initialCustomGrids: customGrids,
				pdfPageCount: pendingBgAlign.pageCount,
				pdfPageNumber: pendingBgAlign.pageNumber,
				pdfLoading: bgLoading,
				onChangePdfPage: handleChangePendingPdfPage,
				onCancel: () => setPendingBgAlign(null),
				onApply: handleApplyPendingBackground
			}, `${pendingBgAlign.fileName ?? "bg"}-${pendingBgAlign.pageNumber}`)
		]
	});
};
// src/components/DungeonMasterWorkspace.tsx
function buildCampaignJoinUrl(inviteCode) {
	if (typeof window === "undefined") return `/?join=${encodeURIComponent(inviteCode)}`;
	return `${window.location.origin}/?join=${encodeURIComponent(inviteCode)}`;
}
var DungeonMasterWorkspace = ({ activeSection, onChangeSection, activeSystem, authorDefault, characters, activeCharacterId, onUpdateCharacter, campaigns, selectedCampaignId, onSelectCampaign, roomPresence, onAssignCharacterToCampaign, onCreateCampaign, onToggleCampaignBook, onDeleteCampaign, onRemoveCampaignPlayer, onLaunchCampaignTable, room, connected, roomId, onChangeRoomId, userName, userRole, onChangeUserRole, savedMaps, onSaveMap, onUpdateMap, onDeleteMap, onPushMapToCampaign, onMoveToken, onUpsertToken, onDeleteToken, onPaintTerrain, onToggleFog, onCoverAllFog, onClearFog, onSetFogRegion, onSetMapPlayerVisibility, onAddAoE, onClearAoEs, onLoadMapPreset, onUpsertOnDeckMonster, onRemoveOnDeckMonster, onPlaceOnDeckMonster, onUpdateCampaignOnDeck, onResizeMap, onClearTerrain, onChangeSystem, onNextTurn, onRollInitiative, isDarkMode, onAddHomebrewSpellToCharacter, onAddHomebrewWeaponToCharacter }) => {
	const [showCreateCampaign, setShowCreateCampaign] = (0, import_react.useState)(false);
	const [showMonsterCodexModal, setShowMonsterCodexModal] = (0, import_react.useState)(false);
	const [showNpcCodexModal, setShowNpcCodexModal] = (0, import_react.useState)(false);
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const [inspecting, setInspecting] = (0, import_react.useState)(null);
	const [mapEditorDraft, setMapEditorDraft] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (userRole !== "GM") {
			if (showMonsterCodexModal) setShowMonsterCodexModal(false);
			if (showNpcCodexModal) setShowNpcCodexModal(false);
		}
	}, [
		userRole,
		showMonsterCodexModal,
		showNpcCodexModal
	]);
	const selectedCampaign = (0, import_react.useMemo)(() => campaigns.find((c) => c.id === selectedCampaignId) ?? campaigns.find((c) => c.roomId === roomId) ?? campaigns[0], [
		campaigns,
		selectedCampaignId,
		roomId
	]);
	const activeOnDeckMonsters = (0, import_react.useMemo)(() => {
		if (room && selectedCampaign && room.roomId === selectedCampaign.roomId) return room.onDeckMonsters ?? selectedCampaign.onDeckMonsters ?? [];
		return selectedCampaign?.onDeckMonsters ?? room?.onDeckMonsters ?? [];
	}, [room, selectedCampaign]);
	const activeOnDeckCount = (0, import_react.useMemo)(() => totalOnDeckCount(activeOnDeckMonsters), [activeOnDeckMonsters]);
	function handleStageMonsterForCampaign(staged) {
		if (userRole !== "GM") return;
		if (selectedCampaign && room && room.roomId === selectedCampaign.roomId) {
			onUpsertOnDeckMonster(staged, 1);
			return;
		}
		if (selectedCampaign) {
			const next = addMonsterToOnDeck(selectedCampaign.onDeckMonsters ?? [], staged, 1);
			onUpdateCampaignOnDeck(selectedCampaign.id, next);
			return;
		}
		onUpsertOnDeckMonster(staged, 1);
	}
	function handleAdjustCampaignOnDeckQty(monster, delta) {
		if (userRole !== "GM") return;
		if (selectedCampaign && room && room.roomId === selectedCampaign.roomId) {
			onUpsertOnDeckMonster(monster, delta);
			return;
		}
		if (selectedCampaign) {
			const next = updateOnDeckQuantity(selectedCampaign.onDeckMonsters ?? [], monster.monsterId, delta);
			onUpdateCampaignOnDeck(selectedCampaign.id, next);
			return;
		}
		onUpsertOnDeckMonster(monster, delta);
	}
	function handleRemoveCampaignOnDeck(monsterId) {
		if (userRole !== "GM") return;
		if (selectedCampaign && room && room.roomId === selectedCampaign.roomId) {
			onRemoveOnDeckMonster(monsterId);
			return;
		}
		if (selectedCampaign) {
			const next = removeMonsterFromOnDeck(selectedCampaign.onDeckMonsters ?? [], monsterId);
			onUpdateCampaignOnDeck(selectedCampaign.id, next);
			return;
		}
		onRemoveOnDeckMonster(monsterId);
	}
	function handlePlaceMonsterNowFromCodex(staged) {
		if (userRole !== "GM") return;
		onPlaceOnDeckMonster(staged, void 0, false);
		setStatusMessage(`Placed ${staged.name} (AC ${staged.ac}, HP ${staged.hpMax}) directly onto ${selectedCampaign?.name ?? "the active"} Combat Table.`);
		window.setTimeout(() => setStatusMessage(""), 3600);
	}
	function handleDropOnDeckToCombatTable(staged) {
		if (userRole !== "GM") return;
		if (selectedCampaign && roomId !== selectedCampaign.roomId) onChangeRoomId(selectedCampaign.roomId);
		onPlaceOnDeckMonster(staged, void 0, true);
		setStatusMessage(`Dropped ${staged.name} from On Deck onto ${selectedCampaign?.name ?? "the"} Combat Table.`);
		window.setTimeout(() => setStatusMessage(""), 3600);
		onChangeSection("combat");
	}
	function getConnectedUsersForCampaign(camp) {
		if (!camp) return [];
		if (room && room.roomId === camp.roomId) return room.connectedUsers;
		return roomPresence[camp.roomId] ?? [];
	}
	const selectedCampaignConnectedUsers = (0, import_react.useMemo)(() => getConnectedUsersForCampaign(selectedCampaign), [
		selectedCampaign,
		room,
		roomPresence
	]);
	const selectedCampaignMaps = (0, import_react.useMemo)(() => selectedCampaign ? savedMaps.filter((m) => m.campaignId === selectedCampaign.id) : [], [savedMaps, selectedCampaign]);
	const inspectedCharacter = (0, import_react.useMemo)(() => inspecting ? characters.find((c) => c.id === inspecting.characterId) ?? null : null, [inspecting, characters]);
	function handleInspectCharacter(character, tab, playerName) {
		setInspecting({
			characterId: character.id,
			tab,
			playerName
		});
	}
	function handleQuickRemoveCondition(character, condName) {
		onUpdateCharacter({
			...character,
			conditions: character.conditions.filter((c) => c.name !== condName)
		});
	}
	function handlePlaceCharacterOnMap(character, playerName) {
		const acSummary = calculateArmorClass(character);
		const existing = room?.tokens.find((t) => t.characterId === character.id || t.id === `tok-${character.id}`);
		const dexMod = getAbilityMod(character.abilities.dex);
		onUpsertToken({
			id: existing?.id ?? `tok-${character.id}`,
			characterId: character.id,
			ownerName: playerName ?? existing?.ownerName,
			name: character.name,
			kind: "pc",
			system: character.system,
			x: existing?.x ?? 3,
			y: existing?.y ?? 7,
			sizeSquares: existing?.sizeSquares ?? 1,
			color: existing?.color ?? "#1d4ed8",
			hpCurrent: character.hp.current,
			hpMax: character.hp.max,
			ac: acSummary.standard,
			initiative: existing?.initiative ?? 10 + dexMod,
			initMod: dexMod,
			actionsRemaining: existing?.actionsRemaining ?? (character.system === "pf2e" ? 3 : 1),
			maxActions: character.system === "pf2e" ? 3 : 1,
			conditions: character.conditions,
			portraitUrl: character.portraitUrl
		});
		setStatusMessage(existing ? `Synced ${character.name}'s token stats (AC ${acSummary.standard}) on the Combat Table.` : `Placed ${character.name} on the Combat Table so their player can move them.`);
		window.setTimeout(() => setStatusMessage(""), 3600);
		onChangeSection("combat");
	}
	function openNewMapForCampaign(camp) {
		setMapEditorDraft({
			name: `${camp.name} — Encounter Map`,
			description: `Custom tactical battlemap for ${camp.name}`,
			gridCols: 16,
			gridRows: 12,
			terrain: {},
			fog: {},
			campaignId: camp.id,
			visibleToPlayers: true,
			stagedMonsters: []
		});
		onChangeSection("map-editor");
	}
	function openExistingMapInEditor(map) {
		setMapEditorDraft({
			id: map.id,
			name: map.name,
			description: map.description,
			gridCols: map.gridCols,
			gridRows: map.gridRows,
			terrain: { ...map.terrain },
			fog: map.fog ? { ...map.fog } : {},
			campaignId: map.campaignId,
			visibleToPlayers: map.visibleToPlayers !== false,
			stagedMonsters: map.stagedMonsters ? [...map.stagedMonsters] : [],
			backgroundImageUrl: map.backgroundImageUrl,
			backgroundFileName: map.backgroundFileName,
			backgroundFileType: map.backgroundFileType,
			backgroundOpacity: map.backgroundOpacity,
			backgroundFit: map.backgroundFit,
			backgroundOffsetX: map.backgroundOffsetX,
			backgroundOffsetY: map.backgroundOffsetY,
			backgroundScale: map.backgroundScale,
			customGrids: map.customGrids ? map.customGrids.map((g) => ({ ...g })) : []
		});
		onChangeSection("map-editor");
	}
	function openActiveRoomInMapEditor() {
		if (!room) {
			onChangeSection("map-editor");
			return;
		}
		const matchingCampaign = selectedCampaign ?? campaigns.find((c) => c.roomId === room.roomId);
		setMapEditorDraft({
			id: room.activeMapId,
			name: room.name,
			description: matchingCampaign ? `Edited from ${matchingCampaign.name} Combat Table` : "Edited from Combat Table",
			gridCols: room.gridCols,
			gridRows: room.gridRows,
			terrain: { ...room.terrain },
			fog: room.fog ? { ...room.fog } : {},
			campaignId: matchingCampaign?.id,
			visibleToPlayers: room.playersCanViewMap !== false,
			stagedMonsters: room.onDeckMonsters ? [...room.onDeckMonsters] : [],
			backgroundImageUrl: room.backgroundImageUrl,
			backgroundFileName: room.backgroundFileName,
			backgroundFileType: room.backgroundFileType,
			backgroundOpacity: room.backgroundOpacity,
			backgroundFit: room.backgroundFit,
			backgroundOffsetX: room.backgroundOffsetX,
			backgroundOffsetY: room.backgroundOffsetY,
			backgroundScale: room.backgroundScale,
			customGrids: room.customGrids ? room.customGrids.map((g) => ({ ...g })) : []
		});
		onChangeSection("map-editor");
	}
	async function handleCopyJoinLink(campaign) {
		const link = buildCampaignJoinUrl(campaign.inviteCode);
		try {
			await navigator.clipboard.writeText(link);
		} catch {
			const textarea = document.createElement("textarea");
			textarea.value = link;
			textarea.style.position = "fixed";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand("copy");
			document.body.removeChild(textarea);
		}
		setCopiedId(campaign.id);
		setStatusMessage(`Copied shareable join link for "${campaign.name}". Players can paste it in Options → Join Campaign.`);
		window.setTimeout(() => {
			setCopiedId((curr) => curr === campaign.id ? null : curr);
		}, 2200);
		window.setTimeout(() => setStatusMessage(""), 4e3);
	}
	async function handleCreateCampaignSubmit(payload) {
		const created = await onCreateCampaign(payload);
		if (created) {
			setShowCreateCampaign(false);
			onSelectCampaign(created);
			setStatusMessage(created.moduleTitle ? `Created campaign "${created.name}" (${created.moduleTitle}) with join code ${created.inviteCode}.` : `Created and selected campaign "${created.name}" with shareable join code ${created.inviteCode}.`);
			window.setTimeout(() => setStatusMessage(""), 4e3);
		}
		return created;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mf-card relative rounded-xl overflow-hidden p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RealmBannerBackdrop, {
						imageSrc: MYTHOS_REALM_ART.dmWarroom,
						tone: "ember",
						variant: "header",
						objectPosition: "object-center"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
						tone: "ember",
						size: "sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-[0.16em] text-[#FA9466] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
								children: "◆ Dungeon Master Command Suite"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5",
								children: "Dungeon Master Area"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-[#E5DAC6] mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
								children: "Run tactical encounters, build & assign custom maps on phone, tablet, or desktop, manage campaigns & invite links, and craft homebrew."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Dungeon Master Sections",
						className: "relative z-10 w-full xl:w-auto grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-lg bg-[#16131D]/90 shrink-0",
						children: [
							[
								"combat",
								"Combat Table",
								"Combat",
								Swords
							],
							[
								"map-editor",
								"Map Editor",
								"Map Editor",
								Map$1
							],
							[
								"campaigns",
								`Campaigns (${campaigns.length})`,
								`Campaigns (${campaigns.length})`,
								Flag
							],
							[
								"homebrew",
								"Homebrew Studio",
								"Homebrew",
								Sparkles
							]
						].map(([id, label, shortLabel, Icon]) => {
							const active = activeSection === id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								onClick: () => onChangeSection(id),
								className: `min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${active ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sm:hidden truncate",
										children: shortLabel
									})
								]
							}, id);
						})
					})
				]
			}),
			campaigns.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Active Campaign Selector",
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-4 space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Selected Campaign" }),
							selectedCampaign && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-normal text-slate-500 dark:text-slate-400",
								children: [
									"· Room",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular",
										children: selectedCampaign.roomId
									})
								]
							})
						]
					}), selectedCampaign && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-slate-600 dark:text-slate-400",
							children: [
								selectedCampaignMaps.length,
								" ",
								selectedCampaignMaps.length === 1 ? "map" : "maps",
								" ·",
								" ",
								selectedCampaign.players.length,
								" ",
								selectedCampaign.players.length === 1 ? "character" : "characters",
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-emerald-700 dark:text-emerald-400 font-semibold",
									children: [selectedCampaignConnectedUsers.length, " online"]
								}),
								userRole === "GM" && activeOnDeckCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-rose-700 dark:text-rose-400 font-semibold",
									children: [
										" ",
										"· ",
										activeOnDeckCount,
										" on deck"
									]
								}) : null
							]
						}), userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowMonsterCodexModal(true),
								className: "min-h-[40px] lg:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Creature" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowNpcCodexModal(true),
								className: "min-h-[40px] lg:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-medium transition-colors whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add NPC" })]
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: campaigns.map((camp) => {
						const isSelected = selectedCampaign?.id === camp.id;
						const campMapsCount = savedMaps.filter((m) => m.campaignId === camp.id).length;
						const campConnected = getConnectedUsersForCampaign(camp);
						const campPlayersOnline = campConnected.filter((u) => u.role === "Player").length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": isSelected,
							onClick: () => onSelectCampaign(camp),
							className: `min-h-[42px] sm:min-h-[38px] max-w-full inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-left text-xs transition-colors ${isSelected ? "border-rose-700 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100 font-semibold" : "border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#1A1820] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${campConnected.length > 0 ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: camp.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-[11px] opacity-75 shrink-0",
									children: [
										SYSTEM_SHORT_LABELS[camp.system],
										" · ",
										campMapsCount,
										"m ·",
										" ",
										camp.players.length,
										"p",
										campPlayersOnline > 0 ? ` · ${campPlayersOnline} live` : ""
									]
								})
							]
						}, camp.id);
					})
				})]
			}),
			activeSection === "combat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CombatTableView, {
					room,
					connected,
					roomId,
					onChangeRoomId,
					userName,
					userRole,
					onChangeUserRole,
					activeCharacterId,
					activeCampaign: selectedCampaign,
					savedMaps,
					onSaveMap: async (map) => {
						await onSaveMap(map);
					},
					onOpenInMapEditor: openActiveRoomInMapEditor,
					onMoveToken,
					onUpsertToken,
					onDeleteToken,
					onPaintTerrain,
					onToggleFog,
					onCoverAllFog,
					onClearFog,
					onSetFogRegion,
					onSetMapPlayerVisibility,
					onAddAoE,
					onClearAoEs,
					onLoadMapPreset,
					onUpsertOnDeckMonster,
					onRemoveOnDeckMonster,
					onPlaceOnDeckMonster,
					onOpenMonsterCodex: userRole === "GM" ? () => setShowMonsterCodexModal(true) : void 0,
					onOpenNpcCodex: userRole === "GM" ? () => setShowNpcCodexModal(true) : void 0,
					onResizeMap,
					onClearTerrain,
					onChangeSystem,
					onNextTurn,
					onRollInitiative,
					isDarkMode
				}), userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DmPartySummarySection, {
					campaigns,
					activeCampaign: selectedCampaign,
					characters,
					placedTokens: room?.tokens ?? [],
					connectedUsers: selectedCampaignConnectedUsers,
					onInspectCharacter: handleInspectCharacter,
					onQuickRemoveCondition: handleQuickRemoveCondition,
					onPlaceCharacterOnMap: handlePlaceCharacterOnMap,
					onAssignCharacterToCampaign
				})]
			}),
			activeSection === "map-editor" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapEditorView, {
				savedMaps,
				campaigns,
				selectedCampaignId: selectedCampaign?.id,
				initialDraft: mapEditorDraft,
				onClearInitialDraft: () => setMapEditorDraft(null),
				onCreateMap: onSaveMap,
				onUpdateMap,
				onDeleteMap,
				onPushMapToCampaign,
				isDarkMode
			}),
			activeSection === "campaigns" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100",
							children: "Campaigns You Run"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600 dark:text-slate-400 mt-0.5",
							children: "Select a campaign to manage its maps, characters, shareable invite link, and see every player currently connected in real time."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowCreateCampaign(true),
							className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "New Campaign"]
						})]
					}),
					statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "status",
						className: "px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200",
						children: statusMessage
					}),
					campaigns.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base font-medium text-slate-800 dark:text-slate-200",
							children: "You haven't created any campaigns yet."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowCreateCampaign(true),
							className: "min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 text-white text-sm font-medium hover:bg-rose-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Create First Campaign"]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5",
						children: campaigns.map((camp) => {
							const isSelected = selectedCampaign?.id === camp.id;
							const campMapsCount = savedMaps.filter((m) => m.campaignId === camp.id).length;
							const campConnected = getConnectedUsersForCampaign(camp);
							const campPlayersOnline = campConnected.filter((u) => u.role === "Player").length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: `rounded-xl border p-4 flex flex-col justify-between gap-3 transition-colors ${isSelected ? "bg-rose-50/40 dark:bg-rose-950/20 border-rose-700 dark:border-rose-500 ring-1 ring-rose-700/20" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectCampaign(camp),
										className: "text-left min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-rose-700 dark:text-rose-400",
														children: SYSTEM_SHORT_LABELS[camp.system]
													}),
													" ",
													"· ",
													camp.status,
													camp.moduleTitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-slate-600 dark:text-slate-300",
														children: [" ", "· Module"]
													}) : camp.campaignType === "homebrew" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " · Homebrew" }) : null,
													isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold text-emerald-700 dark:text-emerald-400",
														children: [" ", "· Selected"]
													}) : null
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate",
												children: camp.name
											}),
											camp.moduleTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-medium text-rose-700 dark:text-rose-400 truncate mt-0.5",
												children: [camp.moduleTitle, camp.moduleLevelRange ? ` · ${camp.moduleLevelRange}` : ""]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1",
												children: camp.description
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": `Delete campaign ${camp.name}`,
										onClick: () => onDeleteCampaign(camp.id),
										className: "w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-slate-600 dark:text-slate-400",
										children: [
											campMapsCount,
											" ",
											campMapsCount === 1 ? "map" : "maps",
											" ",
											"· ",
											camp.players.length,
											" ",
											camp.players.length === 1 ? "char" : "chars",
											" ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: campConnected.length > 0 ? "text-emerald-700 dark:text-emerald-400 font-semibold" : "",
												children: [
													campConnected.length,
													" online",
													campPlayersOnline > 0 ? ` (${campPlayersOnline}p)` : ""
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectCampaign(camp),
										className: `min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${isSelected ? "bg-rose-700 text-white" : "border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
										children: isSelected ? "In Campaign" : "Select Campaign"
									})]
								})]
							}, camp.id);
						})
					}), selectedCampaign && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": `Campaign Command Panel: ${selectedCampaign.name}`,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col lg:flex-row lg:items-start justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-rose-700 dark:text-rose-400",
														children: SYSTEM_LABELS[selectedCampaign.system]
													}),
													" ",
													"· ",
													selectedCampaign.status,
													" · DM:",
													" ",
													selectedCampaign.dmName,
													" · Room",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular",
														children: selectedCampaign.roomId
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100",
												children: selectedCampaign.name
											}),
											selectedCampaign.moduleTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-medium text-slate-700 dark:text-slate-300",
												children: [
													"Published Module:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-rose-700 dark:text-rose-400 font-semibold",
														children: selectedCampaign.moduleTitle
													}),
													selectedCampaign.modulePublisher ? ` · ${selectedCampaign.modulePublisher}` : "",
													selectedCampaign.moduleLevelRange ? ` · ${selectedCampaign.moduleLevelRange}` : "",
													selectedCampaign.moduleSupportedSystems && selectedCampaign.moduleSupportedSystems.length > 1 ? ` · Cross-Edition (${selectedCampaign.moduleSupportedSystems.map((s) => SYSTEM_SHORT_LABELS[s]).join(" / ")})` : ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl",
												children: selectedCampaign.description
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 shrink-0",
										children: [
											userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowMonsterCodexModal(true),
												className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), "Add Creature"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowNpcCodexModal(true),
												className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-medium transition-colors whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), "Add NPC"]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openNewMapForCampaign(selectedCampaign),
												className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-3.5 h-3.5" }), "+ Add Map"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onLaunchCampaignTable(selectedCampaign),
												className: "min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-semibold transition-colors whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Launch Combat Table"]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "text-sm font-semibold text-slate-900 dark:text-slate-100",
														children: "Connected Players in Campaign"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-xs font-semibold text-emerald-700 dark:text-emerald-400",
													children: [
														selectedCampaignConnectedUsers.filter((u) => u.role === "Player").length,
														" ",
														selectedCampaignConnectedUsers.filter((u) => u.role === "Player").length === 1 ? "player" : "players",
														" ",
														"· ",
														selectedCampaignConnectedUsers.length,
														" online"
													]
												})]
											}),
											selectedCampaignConnectedUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: [
													"Connecting to ",
													selectedCampaign.name,
													"'s live session room..."
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "divide-y divide-slate-200/70 dark:divide-slate-800 text-xs",
												children: selectedCampaignConnectedUsers.map((connUser) => {
													const linkedChar = connUser.role === "Player" ? characters.find((c) => connUser.characterId && c.id === connUser.characterId || selectedCampaign.players.some((pl) => pl.playerName.toLowerCase() === connUser.name.toLowerCase() && (pl.characterId === c.id || pl.characterName && pl.characterName.toLowerCase() === c.name.toLowerCase()))) : void 0;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "py-2 flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "w-2.5 h-2.5 rounded-full shrink-0",
																style: { backgroundColor: connUser.color || "#10b981" }
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "font-semibold text-slate-900 dark:text-slate-100 truncate",
																	children: [connUser.name, linkedChar ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "font-normal text-slate-500 dark:text-slate-400",
																		children: [
																			" ",
																			"· ",
																			linkedChar.name
																		]
																	}) : null]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-[11px] text-slate-500 dark:text-slate-400",
																	children: [
																		connUser.role === "GM" ? "Dungeon Master" : "Connected Player",
																		" ",
																		"·",
																		" ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-emerald-700 dark:text-emerald-400 font-medium",
																			children: "Online now"
																		})
																	]
																})]
															})]
														}), linkedChar && connUser.role === "Player" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1 shrink-0",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => handleInspectCharacter(linkedChar, "sheet", connUser.name),
																	className: "min-h-[30px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "w-3 h-3" }), "Sheet"]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => handleInspectCharacter(linkedChar, "conditions", connUser.name),
																	className: "min-h-[30px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3" }), "Conditions"]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => handleInspectCharacter(linkedChar, "items", connUser.name),
																	className: "min-h-[30px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, { className: "w-3 h-3" }), "+ Item"]
																})
															]
														})]
													}, connUser.id);
												})
											}),
											selectedCampaignConnectedUsers.filter((u) => u.role === "Player").length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800",
												children: "Waiting for players to connect. Share the join link to the right so players can enter this campaign room."
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 flex flex-col justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400" }), "Shareable Player Join Link"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400",
													children: ["Code: ", selectedCampaign.inviteCode]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: [
													"Players paste this link or invite code in",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Options → Join Campaign" }),
													" to join",
													" ",
													selectedCampaign.name,
													" and connect to its live map."
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												readOnly: true,
												"aria-label": `Shareable join link for ${selectedCampaign.name}`,
												value: buildCampaignJoinUrl(selectedCampaign.inviteCode),
												onFocus: (e) => e.currentTarget.select(),
												className: "flex-1 min-w-0 px-2.5 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono-tabular text-xs text-slate-700 dark:text-slate-200"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleCopyJoinLink(selectedCampaign),
												className: `min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${copiedId === selectedCampaign.id ? "bg-emerald-700 text-white" : "bg-slate-900 text-white dark:bg-rose-700 hover:bg-rose-800"}`,
												children: copiedId === selectedCampaign.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Copied Link"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), "Copy Join Link"] })
											})]
										})]
									})]
								})]
							}),
							(selectedCampaign.moduleBooks && selectedCampaign.moduleBooks.length > 0 || selectedCampaign.moduleMapFolios && selectedCampaign.moduleMapFolios.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								"aria-label": `Campaign Books and Map Folios for ${selectedCampaign.name}`,
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-base font-semibold text-slate-900 dark:text-slate-100",
										children: "Campaign Books & Map Folios"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											selectedCampaign.moduleTitle ?? selectedCampaign.name,
											" ",
											"· Track completed adventure volumes and launch included Map Folio battlemaps."
										]
									})] }), selectedCampaign.moduleBooks && selectedCampaign.moduleBooks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0",
										children: [
											selectedCampaign.moduleBooks.filter((b) => b.completed).length,
											"/",
											selectedCampaign.moduleBooks.length,
											" books complete"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 lg:grid-cols-12 gap-4",
									children: [selectedCampaign.moduleBooks && selectedCampaign.moduleBooks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Included Campaign Books (",
												selectedCampaign.moduleBooks.length,
												")"
											] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
											className: "divide-y divide-slate-200/70 dark:divide-slate-800 text-xs",
											children: selectedCampaign.moduleBooks.map((bk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
												className: "py-2.5 first:pt-1 last:pb-0 space-y-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-start gap-2.5 cursor-pointer min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "checkbox",
															checked: Boolean(bk.completed),
															onChange: (e) => onToggleCampaignBook?.(selectedCampaign.id, bk.volumeNumber, e.target.checked),
															"aria-label": `Mark Book ${bk.volumeNumber}: ${bk.title} complete`,
															className: "mt-0.5 h-4 w-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600 shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: `font-semibold ${bk.completed ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-900 dark:text-slate-100"}`,
																	children: [
																		"Book ",
																		bk.volumeNumber,
																		": ",
																		bk.title
																	]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed",
																	children: bk.summary
																}),
																bk.keyLocations && bk.keyLocations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1",
																	children: [
																		"Key Sites:",
																		" ",
																		bk.keyLocations.join(" · ")
																	]
																})
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0",
														children: bk.levelRange
													})]
												})
											}, bk.volumeNumber))
										})]
									}), selectedCampaign.moduleMapFolios && selectedCampaign.moduleMapFolios.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1A1820] p-4 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Associated Map Folios (",
												selectedCampaign.moduleMapFolios.length,
												")"
											] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-3",
											children: selectedCampaign.moduleMapFolios.map((folio) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold text-slate-900 dark:text-slate-100",
													children: folio.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
													children: folio.description
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs",
													children: folio.maps.map((fm) => {
														const linkedSavedMap = selectedCampaignMaps.find((sm) => sm.name === fm.name);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
															className: "py-2 first:pt-1 last:pb-0 flex items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "font-medium text-slate-800 dark:text-slate-200 truncate",
																	children: fm.name
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400",
																	children: [
																		fm.gridCols,
																		"×",
																		fm.gridRows,
																		" grid"
																	]
																})]
															}), linkedSavedMap && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1 shrink-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => openExistingMapInEditor(linkedSavedMap),
																	className: "min-h-[32px] px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
																	children: "Edit"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => {
																		onPushMapToCampaign(linkedSavedMap, selectedCampaign);
																		onChangeSection("combat");
																	},
																	className: "min-h-[32px] px-2.5 py-1 rounded bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-[11px] font-semibold",
																	children: "Load"
																})]
															})]
														}, fm.name);
													})
												})]
											}, folio.id))
										})]
									})]
								})]
							}),
							userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								"aria-label": `On Deck Monsters for ${selectedCampaign.name}`,
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"On Deck Creatures & NPCs (",
												activeOnDeckCount,
												")"
											] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
											children: [
												"DM-only encounter bench for ",
												selectedCampaign.name,
												". Search every edition's monster and NPC codexes to stage allies or enemies ready to drop onto the map."
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowMonsterCodexModal(true),
											className: "flex-1 sm:flex-none min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Add Creature"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowNpcCodexModal(true),
											className: "flex-1 sm:flex-none min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-xs font-medium transition-colors whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), "Add NPC"]
										})]
									})]
								}), activeOnDeckMonsters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3",
									children: [
										"No creatures or NPCs staged on deck for ",
										selectedCampaign.name,
										" yet. Use Add Creature or Add NPC to search across D&D 5e (2014 & 2024) and Pathfinder (1e & 2e)."
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800 text-xs",
									children: activeOnDeckMonsters.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-3 h-3 rounded-full shrink-0",
												style: { backgroundColor: entry.color }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-semibold text-slate-900 dark:text-slate-100 truncate",
													children: [
														entry.name,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular font-normal text-slate-500 dark:text-slate-400",
															children: ["×", entry.quantity]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 truncate",
													children: [
														SYSTEM_SHORT_LABELS[entry.system],
														" ·",
														" ",
														entry.sourceBook,
														" · ",
														entry.crOrLevel,
														" · AC",
														" ",
														entry.ac,
														" · HP ",
														entry.hpMax
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Decrease ${entry.name} quantity`,
															onClick: () => handleAdjustCampaignOnDeckQty(entry, -1),
															className: "w-8 h-8 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono-tabular w-7 text-center font-semibold text-slate-900 dark:text-slate-100",
															children: entry.quantity
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Increase ${entry.name} quantity`,
															onClick: () => handleAdjustCampaignOnDeckQty(entry, 1),
															className: "w-8 h-8 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" })
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleDropOnDeckToCombatTable(entry),
													className: "min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 dark:bg-[#D99A32] hover:bg-rose-700 text-[#111014] font-medium whitespace-nowrap transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3" }), "Drop on Table"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Remove ${entry.name} from On Deck`,
													onClick: () => handleRemoveCampaignOnDeck(entry.monsterId),
													className: "w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
												})
											]
										})]
									}, entry.monsterId))
								})]
							}),
							userRole === "GM" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DmPartySummarySection, {
								campaigns,
								activeCampaign: selectedCampaign,
								characters,
								placedTokens: room?.tokens ?? [],
								connectedUsers: selectedCampaignConnectedUsers,
								onInspectCharacter: handleInspectCharacter,
								onQuickRemoveCondition: handleQuickRemoveCondition,
								onPlaceCharacterOnMap: handlePlaceCharacterOnMap,
								onAssignCharacterToCampaign
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-rose-700 dark:text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Campaign Roster (",
												selectedCampaign.players.length,
												" ",
												selectedCampaign.players.length === 1 ? "character" : "characters",
												")"
											] })]
										})
									}), selectedCampaign.players.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: "No characters placed in this campaign yet. Use the picker in Party Character Summary above or share the invite link."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs",
										children: selectedCampaign.players.map((pl) => {
											const linkedChar = characters.find((c) => c.id === pl.characterId || pl.characterName && c.name.toLowerCase() === pl.characterName.toLowerCase());
											const liveAc = linkedChar ? calculateArmorClass(linkedChar).standard : null;
											const isOnline = selectedCampaignConnectedUsers.some((u) => pl.characterId && u.characterId === pl.characterId || u.name.toLowerCase() === pl.playerName.toLowerCase());
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-medium text-slate-900 dark:text-slate-100 truncate flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${isOnline ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "truncate",
															children: [pl.playerName, pl.characterName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-normal text-slate-500 dark:text-slate-400",
																children: [
																	" ",
																	"· ",
																	pl.characterName
																]
															}) : null]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
														children: [
															isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-emerald-700 dark:text-emerald-400 font-semibold",
																children: "Online"
															}) : "Offline",
															" · ",
															"Joined ",
															pl.joinedAt,
															liveAc !== null ? ` · AC ${liveAc}` : ""
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1 shrink-0",
													children: [linkedChar && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleInspectCharacter(linkedChar, "sheet", pl.playerName),
														className: "min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "w-3 h-3" }), "Sheet"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														"aria-label": `Remove ${pl.playerName} from ${selectedCampaign.name}`,
														onClick: async () => {
															await onRemoveCampaignPlayer(selectedCampaign.id, pl.id);
															setStatusMessage(`Removed ${pl.playerName} from "${selectedCampaign.name}".`);
															window.setTimeout(() => setStatusMessage(""), 3500);
														},
														className: "min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3 h-3" }), "Remove"]
													})]
												})]
											}, pl.id);
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-4 h-4 text-rose-700 dark:text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Campaign Maps (",
												selectedCampaignMaps.length,
												")"
											] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openNewMapForCampaign(selectedCampaign),
											className: "min-h-[34px] sm:min-h-[30px] inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Add Map"]
										})]
									}), selectedCampaignMaps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											"No maps placed in ",
											selectedCampaign.name,
											" yet — tap Add Map to build one in the Map Editor."
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "divide-y divide-slate-100 dark:divide-slate-800 text-xs",
										children: selectedCampaignMaps.map((campMap) => {
											const isAllowed = campMap.visibleToPlayers !== false;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "py-2.5 flex flex-col gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-slate-900 dark:text-slate-100 truncate block",
															children: campMap.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400",
															children: [
																campMap.gridCols,
																"×",
																campMap.gridRows,
																" (",
																campMap.gridCols * 5,
																"×",
																campMap.gridRows * 5,
																" ft)",
																campMap.stagedMonsters && campMap.stagedMonsters.length > 0 ? ` · ${totalOnDeckCount(campMap.stagedMonsters)} on deck` : ""
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => onUpdateMap(campMap.id, { visibleToPlayers: !isAllowed }),
																className: `min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border whitespace-nowrap transition-colors ${isAllowed ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200" : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"}`,
																children: isAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }), "Players"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3 h-3" }), "DM Only"] })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => openExistingMapInEditor(campMap),
																className: "min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brush, { className: "w-3 h-3" }), "Edit"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => onPushMapToCampaign(campMap, selectedCampaign),
																className: "min-h-[32px] sm:min-h-[28px] inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-900 dark:bg-slate-800 hover:bg-[#D99A32] text-[#111014] whitespace-nowrap",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3 h-3" }), "Load"]
															})
														]
													})]
												}), campaigns.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Campaign placement:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														"aria-label": `Move map ${campMap.name} to another campaign`,
														value: campMap.campaignId ?? selectedCampaign.id,
														onChange: (e) => onUpdateMap(campMap.id, { campaignId: e.target.value }),
														className: "px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-200",
														children: campaigns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: c.id,
															children: c.name
														}, c.id))
													})]
												})]
											}, campMap.id);
										})
									})]
								})]
							})
						]
					})] }),
					showCreateCampaign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateCampaignModal, {
						defaultSystem: selectedCampaign?.system ?? activeSystem,
						defaultDmName: userName || "Dungeon Master",
						userRole,
						onChangeUserRole,
						onClose: () => setShowCreateCampaign(false),
						onCreate: handleCreateCampaignSubmit
					})
				]
			}),
			activeSection === "homebrew" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomebrewStudioView, {
				activeSystem,
				authorDefault,
				onAddHomebrewSpellToCharacter,
				onAddHomebrewWeaponToCharacter
			}),
			inspectedCharacter && inspecting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DmCharacterInspectorModal, {
				character: inspectedCharacter,
				playerName: inspecting.playerName,
				initialTab: inspecting.tab,
				onClose: () => setInspecting(null),
				onUpdateCharacter
			}),
			userRole === "GM" && showMonsterCodexModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonsterCodexSearchPanel, {
				mode: "modal",
				defaultSystem: selectedCampaign?.system ?? room?.system ?? activeSystem,
				campaignName: selectedCampaign?.name,
				onDeckMonsters: activeOnDeckMonsters,
				onStageMonster: handleStageMonsterForCampaign,
				onPlaceMonsterNow: handlePlaceMonsterNowFromCodex,
				onClose: () => setShowMonsterCodexModal(false)
			}),
			userRole === "GM" && showNpcCodexModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NpcCodexSearchPanel, {
				mode: "modal",
				defaultSystem: selectedCampaign?.system ?? room?.system ?? activeSystem,
				campaignName: selectedCampaign?.name,
				onDeckMonsters: activeOnDeckMonsters,
				onStageNpc: handleStageMonsterForCampaign,
				onPlaceNpcNow: handlePlaceMonsterNowFromCodex,
				onClose: () => setShowNpcCodexModal(false)
			})
		]
	});
};
export { DungeonMasterWorkspace };
