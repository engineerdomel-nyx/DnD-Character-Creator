import { A as useAuth, ct as require_react, j as require_jsx_runtime, r as SYSTEM_SHORT_LABELS, st as createLucideIcon, ut as __toESM } from "./rulesMath-BP-sNQAG.js";
import { $t as Link2, Bt as RealmBannerBackdrop, Ht as Users, Kt as ShieldCheck, Qt as LogIn, Rt as GildedCorners, Ut as Swords, Vt as PWAInstallButton, Wt as Smartphone, Zt as LogOut, an as CircleCheck, en as LayoutGrid, zt as MYTHOS_REALM_ART } from "./index-C-6JmyQP.js";
import { t as Eye } from "./eye-C06wb8Nk.js";
import { t as Printer } from "./printer-Ws51WR7f.js";
import { t as UserCheck } from "./user-check-B8QvRNTR.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CloudOff = createLucideIcon("cloud-off", [
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193",
		key: "yfwify"
	}],
	["path", {
		d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07",
		key: "jlfiyv"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Cloud = createLucideIcon("cloud", [["path", {
	d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",
	key: "p7xjir"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var HardDrive = createLucideIcon("hard-drive", [
	["line", {
		x1: "22",
		x2: "2",
		y1: "12",
		y2: "12",
		key: "1y58io"
	}],
	["path", {
		d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
		key: "oot6mr"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "16",
		y2: "16",
		key: "sgf278"
	}],
	["line", {
		x1: "10",
		x2: "10.01",
		y1: "16",
		y2: "16",
		key: "1l4acy"
	}]
]);
// src/components/OptionsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var OptionsView = ({ initialJoinInput = "", userName, onChangeUserName, characters, activeCharacterId, joinedCampaigns, savedMaps, isOnline = true, hasPendingCloudWrites = false, offlineCacheEnabled = false, offlineVaultSummary = null, onJoinCampaign, onEnterJoinedCampaign, onOpenCustomSheetWindow }) => {
	const { user, isSignedIn, signingIn, authError, signInWithGoogle, signOutUser } = useAuth();
	const [joinLinkInput, setJoinLinkInput] = (0, import_react.useState)(initialJoinInput);
	const [selectedCharId, setSelectedCharId] = (0, import_react.useState)(activeCharacterId || characters[0]?.id || "");
	const [joining, setJoining] = (0, import_react.useState)(false);
	const [joinError, setJoinError] = (0, import_react.useState)("");
	const [joinedBanner, setJoinedBanner] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (initialJoinInput) setJoinLinkInput(initialJoinInput);
	}, [initialJoinInput]);
	(0, import_react.useEffect)(() => {
		if (!selectedCharId && characters.length > 0) setSelectedCharId(activeCharacterId || characters[0].id);
	}, [
		activeCharacterId,
		characters,
		selectedCharId
	]);
	async function handleSubmitJoin(e) {
		e.preventDefault();
		if (!isSignedIn) {
			setJoinError("Sign in with your Google account first to join a campaign.");
			return;
		}
		if (!joinLinkInput.trim()) {
			setJoinError("Paste a shareable campaign link or invite code first.");
			return;
		}
		setJoining(true);
		setJoinError("");
		setJoinedBanner(null);
		const chosenChar = characters.find((c) => c.id === selectedCharId);
		const result = await onJoinCampaign({
			joinLinkOrCode: joinLinkInput.trim(),
			playerName: userName.trim() || "Adventurer",
			characterId: chosenChar?.id,
			characterName: chosenChar?.name
		});
		setJoining(false);
		if (result.error) {
			setJoinError(result.error);
			return;
		}
		if (result.campaign) {
			setJoinedBanner(result.campaign);
			setJoinLinkInput("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 max-w-4xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mf-card rounded-xl overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative border-b border-[#D99A32]/35 px-4 sm:px-5 py-4 sm:py-5 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RealmBannerBackdrop, {
							imageSrc: MYTHOS_REALM_ART.forgeOptions,
							tone: "gold",
							variant: "header",
							objectPosition: "object-right"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
							tone: "gold",
							size: "sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-[0.16em] text-[#F2CA74] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
									children: "◆ Player & Tabletop Configuration"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5",
									children: "Options & Campaign Access"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[#E5DAC6] mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
									children: "Join a Dungeon Master's campaign with a shareable invite link, manage your joined campaigns, or design a printable Custom Character Sheet."
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "options-account-security",
				className: "mf-card rounded-xl overflow-hidden scroll-mt-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
						tone: "gold",
						size: "sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-lg bg-[#2A1F10] border border-[#E8B95C]/70 shadow-[0_0_16px_rgba(217,154,50,0.32)] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-[#FCE4A6]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-base sm:text-lg font-bold text-[#F6EEE0]",
									children: "Account & Ownership Security"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#B5A996]",
									children: "Characters, campaigns, tactical maps, uploaded PDFs, and DM table permissions are tied to your verified account."
								})]
							})]
						}), isSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void signOutUser(),
							className: "w-full sm:w-auto min-h-[42px] sm:min-h-[38px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#D99A32]/50 bg-[#1A1820] hover:bg-[#2F2A37] text-[#F1E8D8] text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 text-[#E8B95C]" }), "Sign Out"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: signingIn,
							onClick: () => void signInWithGoogle(),
							className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-4 h-4 shrink-0" }), signingIn ? "Signing In..." : "Sign In with Google"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 sm:px-5 py-3.5 space-y-2 text-xs sm:text-sm text-[#DFD3BF]",
						children: [isSignedIn && user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [user.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: user.photoURL,
									alt: user.displayName || "Account avatar",
									referrerPolicy: "no-referrer",
									className: "w-9 h-9 rounded-full border border-[#D99A32]/60 object-cover shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-full bg-[#2E2110] border border-[#D99A32]/60 flex items-center justify-center text-xs font-bold text-[#F8E3B5] shrink-0",
									children: (user.displayName || user.email || "A").slice(0, 1).toUpperCase()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-[#F6EEE0] truncate",
										children: user.displayName || "MythosForge Adventurer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-[#A99E8D] truncate",
										children: user.email
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-700/70 text-[11px] font-semibold text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Verified Account Ownership"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-testid": "cloud-sync-badge",
									className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold ${!isOnline ? "bg-[#361509] border-[#E85B24]/70 text-[#FDB896]" : hasPendingCloudWrites ? "bg-[#2E2110] border-[#D99A32]/70 text-[#FCE4A6]" : "bg-[#1D1530] border-[#8B5CF6]/60 text-[#D8C4FF]"}`,
									children: !isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "w-3.5 h-3.5" }), "Offline — Edits Queued for Cloud Sync"] }) : hasPendingCloudWrites ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "w-3.5 h-3.5" }), "Syncing to Cloud Firestore…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "w-3.5 h-3.5" }),
										"Cloud Firestore Synced",
										offlineCacheEnabled ? " • Offline Ready" : ""
									] })
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-[#D4C8B4]",
							children: "You are currently browsing as a guest. Sign in with Google to save private characters, run campaigns as Dungeon Master, sync across devices with offline caching, and join live multiplayer tables."
						}), authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "alert",
							className: "px-3 py-2 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs text-[#FDB896]",
							children: authError
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "options-pwa-offline",
				"data-testid": "options-pwa-offline-card",
				className: "mf-card rounded-xl overflow-hidden scroll-mt-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
						tone: "violet",
						size: "sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-lg bg-[#2A1548] border border-[#B587EC]/70 shadow-[0_0_16px_rgba(147,91,212,0.35)] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4 text-[#E4D2FA]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-base sm:text-lg font-bold text-[#F6EEE0]",
									children: "Install App & Offline Vault"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#B5A996]",
									children: "Install MythosForge as a standalone app on PC, Android, or iOS with Service Worker + IndexedDB offline caching."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "card" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 sm:px-5 py-3.5 space-y-3 text-xs sm:text-sm text-[#DFD3BF]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D1530] border border-[#8B5CF6]/55 text-[11px] font-semibold text-[#D8C4FF]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5" }), offlineVaultSummary?.storageBackend === "indexeddb" ? "IndexedDB Offline Vault Active" : "Local Offline Cache Active"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1F1C26] border border-[#3B3446] text-[11px] font-mono-tabular text-[#E8D9BE]",
									children: [
										offlineVaultSummary?.charactersCount ?? characters.length,
										" Characters ·",
										" ",
										offlineVaultSummary?.mapsCount ?? savedMaps.length,
										" Maps ·",
										" ",
										offlineVaultSummary?.customSheetsCount ?? 0,
										" Custom Sheets"
									]
								}),
								offlineVaultSummary && offlineVaultSummary.pendingMutationsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#2E2110] border border-[#D99A32]/70 text-[11px] font-semibold text-[#FCE4A6]",
									children: [offlineVaultSummary.pendingMutationsCount, " queued offline edits"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#A99E8D]",
							children: "Your active characters, tactical maps, and custom character sheets are automatically mirrored to IndexedDB so you can keep playing at the table even without an internet connection."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "options-custom-sheet",
				className: "mf-card rounded-xl overflow-hidden scroll-mt-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
						tone: "gold",
						size: "sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tt-block-header px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-lg bg-[#2E2110] border border-[#E8B95C]/70 shadow-[0_0_16px_rgba(217,154,50,0.32)] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4 text-[#FCE4A6]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-base sm:text-lg font-bold text-[#F6EEE0]",
									children: "Custom Character Sheet"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#B5A996]",
									children: "Open the dedicated printable sheet window to arrange widget blocks (4×1, 4×2, 2×4, etc.) and drag corners to resize."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "open-custom-character-sheet-btn",
							onClick: onOpenCustomSheetWindow,
							className: "w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 shrink-0" }), "Open Custom Character Sheet"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 sm:px-5 py-3.5 text-xs sm:text-sm text-[#DFD3BF]",
						children: "Add, snap, resize, and edit every character sheet section directly on a live printable sheet preview, then save, export JSON, or print."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "options-join-campaign",
				className: "mf-card rounded-xl overflow-hidden scroll-mt-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
						tone: "violet",
						size: "sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tt-block-header px-4 sm:px-5 py-3.5 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-lg bg-[#2A1548] border border-[#B587EC]/70 shadow-[0_0_16px_rgba(147,91,212,0.38)] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-4 h-4 text-[#E4D2FA]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base sm:text-lg font-bold text-[#F6EEE0]",
							children: "Join Campaign"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#B5A996]",
							children: "Enter the shareable campaign link or invite code provided by your Dungeon Master."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmitJoin,
						className: "p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-[#D4C8B4]",
									children: "Shareable Campaign Join Link or Invite Code"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									"aria-label": "Shareable Campaign Join Link",
									value: joinLinkInput,
									onChange: (e) => setJoinLinkInput(e.target.value),
									placeholder: "Paste link (e.g. https://.../?join=VAELOR-5524) or code (VAELOR-5524)",
									className: "mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] font-mono-tabular text-xs sm:text-sm text-[#F1E8D8]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-[#D4C8B4]",
										children: "Your Player Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: userName,
										onChange: (e) => onChangeUserName(e.target.value),
										placeholder: "Player handle",
										className: "mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] text-sm text-[#F1E8D8]"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium text-[#D4C8B4]",
										children: "Character Joining the Party"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										"aria-label": "Character Joining Campaign",
										value: selectedCharId,
										onChange: (e) => setSelectedCharId(e.target.value),
										className: "mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#363140] bg-[#111014] text-sm text-[#F1E8D8]",
										children: characters.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: c.id,
											children: [
												c.name,
												" (",
												SYSTEM_SHORT_LABELS[c.system],
												" · Lvl ",
												c.level,
												")"
											]
										}, c.id))
									})]
								})]
							}),
							joinError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								className: "px-3.5 py-2.5 rounded-lg bg-[#361509] border border-[#E85B24]/70 text-xs sm:text-sm text-[#FDB896]",
								children: joinError
							}),
							joinedBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "status",
								className: "px-4 py-3 rounded-lg bg-[#1A2820] border border-emerald-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2 text-xs sm:text-sm text-emerald-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Joined ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: joinedBanner.name }),
										" (",
										SYSTEM_SHORT_LABELS[joinedBanner.system],
										" · DM:",
										" ",
										joinedBanner.dmName,
										")."
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onEnterJoinedCampaign(joinedBanner),
									className: "min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Enter Campaign Table"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: joining,
									className: "w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-sm font-bold disabled:opacity-50 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4" }), joining ? "Joining Campaign..." : "Join Campaign"]
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-[#242129] border border-[#363140] rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#1A1820] border-b border-[#363140] px-4 sm:px-5 py-3 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base sm:text-lg font-bold text-[#F1E8D8]",
						children: "Your Joined Campaigns"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono-tabular text-xs text-[#E8B95C]",
						children: [
							joinedCampaigns.length,
							" ",
							joinedCampaigns.length === 1 ? "campaign" : "campaigns"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 sm:p-5",
					children: joinedCampaigns.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[#A99E8D]",
						children: "You haven't joined a campaign via shareable link yet. Paste an invite link above to connect to a Dungeon Master's table."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-[#363140]",
						children: joinedCampaigns.map((camp) => {
							const allowedMaps = savedMaps.filter((m) => m.campaignId === camp.id && m.visibleToPlayers !== false);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-[#A99E8D]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-[#E8B95C]",
													children: SYSTEM_SHORT_LABELS[camp.system]
												}),
												" ",
												"· DM: ",
												camp.dmName,
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3" }),
														camp.players.length,
														" players"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-[#F1E8D8] truncate mt-0.5",
											children: camp.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#A99E8D] truncate mt-0.5",
											children: camp.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-[#CEAEF5] mt-1 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: allowedMaps.length > 0 ? `DM-allowed maps (${allowedMaps.length}): ${allowedMaps.map((m) => m.name).join(", ")}` : "Waiting for DM to allow campaign maps"
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onEnterJoinedCampaign(camp),
									className: "w-full sm:w-auto min-h-[42px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D99A32] hover:bg-[#E5AE4E] text-[#111014] text-xs font-bold whitespace-nowrap shrink-0 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Open Combat Table"]
								})]
							}, camp.id);
						})
					})
				})]
			})
		]
	});
};
export { OptionsView };
