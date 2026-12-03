import { A as useAuth, at as X, ct as require_react, j as require_jsx_runtime, n as SYSTEM_LABELS, ot as Download, r as SYSTEM_SHORT_LABELS, st as createLucideIcon, ut as __toESM } from "./rulesMath-BP-sNQAG.js";
import { $t as Link2, Bt as RealmBannerBackdrop, Rt as GildedCorners, Ut as Swords, Yt as Plus, cn as BookOpen, in as Columns2, nn as FileText, zt as MYTHOS_REALM_ART } from "./index-C-6JmyQP.js";
import { c as authFetch, l as FileCheck2, t as SourcebookPdfModal, u as ExternalLink } from "./SourcebookPdfModal-SU-CiH8J.js";
import { n as Search } from "./trash-2-CuiQ1Vh_.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Library = createLucideIcon("library", [
	["path", {
		d: "m16 6 4 14",
		key: "ji33uf"
	}],
	["path", {
		d: "M12 6v14",
		key: "1n7gus"
	}],
	["path", {
		d: "M8 8v12",
		key: "1gg7y9"
	}],
	["path", {
		d: "M4 4v16",
		key: "6qkkli"
	}]
]);
// src/components/RulesLibraryView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"all",
	"Spells",
	"Classes",
	"Species & Ancestries",
	"Backgrounds",
	"Feats & Masteries",
	"Equipment",
	"Monsters",
	"Conditions",
	"Core Rules"
];
var BOOK_TYPES = [
	"all",
	"Core Rulebook",
	"Rules Expansion",
	"Setting & Lore",
	"Bestiary & Monsters",
	"Adventure & Anthology"
];
var EDITION_ORDER = [
	"5e-2014",
	"5e-2024",
	"pf1e",
	"pf2e"
];
var CUSTOM_PDF_STORAGE_KEY = "tome-custom-book-pdfs";
var ENTRIES_PAGE_SIZE = 60;
function isSafeHttpUrl(raw) {
	try {
		const parsed = new URL(raw.trim());
		return parsed.protocol === "https:" || parsed.protocol === "http:";
	} catch {
		return false;
	}
}
function loadCustomBookPdfs() {
	try {
		const raw = window.localStorage.getItem(CUSTOM_PDF_STORAGE_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return {};
		const clean = {};
		for (const [k, v] of Object.entries(parsed)) if (typeof v === "string" && isSafeHttpUrl(v)) clean[k] = v.trim();
		return clean;
	} catch {
		return {};
	}
}
var RulesLibraryView = ({ requestedViewMode, requestedViewNonce, onAddSpellToActiveCharacter, onSpawnMonsterOnMap }) => {
	const [systemFilter, setSystemFilter] = (0, import_react.useState)("all");
	const [categoryFilter, setCategoryFilter] = (0, import_react.useState)("all");
	const [bookFilter, setBookFilter] = (0, import_react.useState)("all");
	const [bookTypeFilter, setBookTypeFilter] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [viewMode, setViewMode] = (0, import_react.useState)(requestedViewMode ?? "entries");
	(0, import_react.useEffect)(() => {
		if (requestedViewMode) setViewMode(requestedViewMode);
	}, [requestedViewMode, requestedViewNonce]);
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [books, setBooks] = (0, import_react.useState)([]);
	const [allSystemBooks, setAllSystemBooks] = (0, import_react.useState)([]);
	const [totalBooksCount, setTotalBooksCount] = (0, import_react.useState)(0);
	const [comparisons, setComparisons] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)("");
	const [visibleLimit, setVisibleLimit] = (0, import_react.useState)(ENTRIES_PAGE_SIZE);
	const [customPdfs, setCustomPdfs] = (0, import_react.useState)(() => loadCustomBookPdfs());
	const [editingPdfBookId, setEditingPdfBookId] = (0, import_react.useState)(null);
	const [pdfDraftUrl, setPdfDraftUrl] = (0, import_react.useState)("");
	const [pdfError, setPdfError] = (0, import_react.useState)("");
	const { user, isSignedIn } = useAuth();
	const [activePdfBook, setActivePdfBook] = (0, import_react.useState)(null);
	const [uploadedPdfs, setUploadedPdfs] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (!isSignedIn || !user) {
			setUploadedPdfs({});
			return;
		}
		let active = true;
		authFetch("/api/sourcebooks/pdfs").then((res) => res.ok ? res.json() : null).then((data) => {
			if (active && data?.uploaded && typeof data.uploaded === "object") setUploadedPdfs(data.uploaded);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [isSignedIn, user?.uid]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const controller = new AbortController();
		async function fetchRules() {
			setLoading(true);
			try {
				const params = new URLSearchParams({
					system: systemFilter,
					category: categoryFilter,
					book: bookFilter,
					bookType: bookTypeFilter,
					q: query
				});
				const res = await fetch(`/api/rules?${params.toString()}`, { signal: controller.signal });
				if (!res.ok) throw new Error("Failed to query rules library");
				const data = await res.json();
				if (active) {
					setEntries(data.entries ?? []);
					setBooks(data.books ?? []);
					setAllSystemBooks(data.allSystemBooks ?? data.books ?? []);
					setTotalBooksCount(data.totalBooksCount ?? data.books?.length ?? 0);
					setComparisons(data.comparisons ?? []);
				}
			} catch (err) {
				if (err.name !== "AbortError") console.error(err);
			} finally {
				if (active) setLoading(false);
			}
		}
		const delayMs = query.trim().length > 0 ? 150 : 0;
		const timer = window.setTimeout(() => {
			fetchRules();
		}, delayMs);
		setVisibleLimit(ENTRIES_PAGE_SIZE);
		return () => {
			active = false;
			window.clearTimeout(timer);
			controller.abort();
		};
	}, [
		systemFilter,
		categoryFilter,
		bookFilter,
		bookTypeFilter,
		query
	]);
	const activeBookMeta = (0, import_react.useMemo)(() => allSystemBooks.find((b) => b.id === bookFilter), [allSystemBooks, bookFilter]);
	const groupedBooksByEdition = (0, import_react.useMemo)(() => {
		return (systemFilter === "all" ? EDITION_ORDER : [systemFilter]).map((sys) => ({
			system: sys,
			items: books.filter((b) => b.system === sys)
		})).filter((group) => group.items.length > 0);
	}, [books, systemFilter]);
	const visibleEntries = (0, import_react.useMemo)(() => entries.slice(0, visibleLimit), [entries, visibleLimit]);
	function notifyAction(msg) {
		setFeedbackMsg(msg);
		window.setTimeout(() => setFeedbackMsg(""), 3e3);
	}
	function handleChangeSystem(nextSystem) {
		setSystemFilter(nextSystem);
		setBookFilter("all");
	}
	function persistCustomPdfs(next) {
		setCustomPdfs(next);
		try {
			window.localStorage.setItem(CUSTOM_PDF_STORAGE_KEY, JSON.stringify(next));
		} catch {}
	}
	function handleSaveCustomPdf(book) {
		const trimmed = pdfDraftUrl.trim();
		if (!trimmed) {
			const next = { ...customPdfs };
			delete next[book.id];
			persistCustomPdfs(next);
			setEditingPdfBookId(null);
			setPdfError("");
			notifyAction(`Restored official PDF link for ${book.shortCode}.`);
			return;
		}
		if (!isSafeHttpUrl(trimmed)) {
			setPdfError("Enter a valid https:// or http:// PDF URL.");
			return;
		}
		persistCustomPdfs({
			...customPdfs,
			[book.id]: trimmed
		});
		setEditingPdfBookId(null);
		setPdfError("");
		notifyAction(`Saved custom PDF link for ${book.title}.`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mf-card rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative p-4 sm:p-5 border-b border-[#935BD4]/30 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RealmBannerBackdrop, {
							imageSrc: MYTHOS_REALM_ART.arcaneArchive,
							tone: "violet",
							variant: "header",
							objectPosition: "object-right"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GildedCorners, {
							tone: "violet",
							size: "sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-[0.16em] text-[#CEAEF5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
									children: "◆ Searchable Multi-Edition Cloud Archive"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-xl sm:text-2xl font-bold mf-title-gold mt-0.5",
									children: "Official Rules Compendium"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[#E5DAC6] mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]",
									children: "Query Core Rulebooks and complementary expansions across D&D 5e (2014), D&D 5.5 (2024), Pathfinder 1e, and Pathfinder 2e Remaster."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "tablist",
								"aria-label": "Rules Compendium Views",
								className: "w-full md:w-auto flex flex-nowrap items-center gap-1 p-1 rounded-lg bg-[#16131D]/90 overflow-x-auto no-scrollbar shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "tab",
										"aria-selected": viewMode === "entries",
										onClick: () => setViewMode("entries"),
										className: `min-h-[42px] sm:min-h-[38px] flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${viewMode === "entries" ? "text-[#FCE9BE]" : "text-[#B5A996] hover:text-[#F1E8D8]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }), "Rules Search"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "tab",
										"aria-selected": viewMode === "compare",
										onClick: () => setViewMode("compare"),
										className: `min-h-[42px] sm:min-h-[38px] flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${viewMode === "compare" ? "text-[#FCE9BE]" : "text-[#B5A996] hover:text-[#F1E8D8]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Columns2, { className: "w-3.5 h-3.5 shrink-0" }), "Compare Editions"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "tab",
										"aria-selected": viewMode === "books",
										onClick: () => setViewMode("books"),
										className: `min-h-[42px] sm:min-h-[38px] flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${viewMode === "books" ? "text-[#FCE9BE]" : "text-[#B5A996] hover:text-[#F1E8D8]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "w-3.5 h-3.5 shrink-0" }),
											"Sourcebooks (",
											totalBooksCount || books.length,
											")"
										]
									})
								]
							})]
						})
					]
				}), (viewMode === "entries" || viewMode === "books") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col lg:flex-row gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "search",
									"aria-label": viewMode === "books" ? "Search official sourcebooks and supplements" : "Search official rules",
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: viewMode === "books" ? "Search sourcebooks (e.g., Xanathar, Tasha, Advanced Player's Guide, Secrets of Magic, Rage of Elements)..." : "Search spells, classes, subclasses, feats, masteries, monsters...",
									className: "w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full lg:w-auto flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar shrink-0",
								children: [
									"all",
									"5e-2014",
									"5e-2024",
									"pf1e",
									"pf2e"
								].map((sys) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleChangeSystem(sys),
									className: `min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${systemFilter === sys ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
									children: sys === "all" ? "All Systems" : SYSTEM_SHORT_LABELS[sys]
								}, sys))
							})]
						}),
						viewMode === "entries" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
								children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCategoryFilter(cat),
									className: `min-h-[38px] sm:min-h-[30px] px-3 py-1 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 ${categoryFilter === cat ? "bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: cat === "all" ? "All Categories" : cat
								}, cat))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 w-full md:w-auto shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "compendium-sourcebook-select",
									className: "text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap",
									children: "Sourcebook:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "compendium-sourcebook-select",
									"aria-label": "Filter by Sourcebook",
									value: bookFilter,
									onChange: (e) => setBookFilter(e.target.value),
									className: "flex-1 md:flex-initial md:max-w-[280px] min-h-[42px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "all",
										children: [
											"All Sourcebooks (",
											allSystemBooks.length,
											")"
										]
									}), allSystemBooks.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: book.id,
										children: [
											"[",
											book.shortCode,
											"] ",
											book.title
										]
									}, book.id))]
								})]
							})]
						}),
						viewMode === "books" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0",
								children: BOOK_TYPES.map((bt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setBookTypeFilter(bt),
									className: `min-h-[38px] sm:min-h-[30px] px-3 py-1 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 ${bookTypeFilter === bt ? "bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: bt === "all" ? "All Book Types" : bt
								}, bt))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap",
								children: [
									"Showing ",
									books.length,
									" of ",
									totalBooksCount || books.length,
									" books"
								]
							})]
						})
					]
				})]
			}),
			viewMode === "entries" && activeBookMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-0.5 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-semibold text-slate-900 dark:text-slate-100",
						children: [
							"Filtering by [",
							activeBookMeta.shortCode,
							"] ",
							activeBookMeta.title
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-slate-600 dark:text-slate-400",
						children: activeBookMeta.scopeSummary
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActivePdfBook(activeBookMeta),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-700 hover:bg-rose-800 text-white font-medium whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), "Read PDF Document"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/api/sourcebooks/${encodeURIComponent(activeBookMeta.id)}/pdf?download=1`,
							download: true,
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download PDF"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: customPdfs[activeBookMeta.id] || activeBookMeta.pdfUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [customPdfs[activeBookMeta.id] ? "Custom URL" : activeBookMeta.pdfLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
						}),
						activeBookMeta.referenceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: activeBookMeta.referenceUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [activeBookMeta.referenceLabel ?? "Official Reference", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setBookFilter("all"),
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), "Clear book filter"]
						})
					]
				})]
			}),
			feedbackMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm font-medium text-emerald-900 dark:text-emerald-200",
				children: feedbackMsg
			}),
			viewMode === "entries" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					1,
					2,
					3,
					4
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse" }, n))
			}) : entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-medium text-slate-800 dark:text-slate-200",
					children: activeBookMeta ? `No indexed entries match current filters in ${activeBookMeta.title}.` : `No official entries match "${query}"`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setQuery("");
						setSystemFilter("all");
						setCategoryFilter("all");
						setBookFilter("all");
					},
					className: "text-sm font-medium text-rose-700 dark:text-rose-400 hover:underline",
					children: "Reset search & filters"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular",
							children: [
								"Showing ",
								visibleEntries.length.toLocaleString(),
								" of",
								" ",
								entries.length.toLocaleString(),
								" indexed rules entries"
							]
						}), entries.length > visibleLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Use search or category filters to narrow further" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: visibleEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-rose-700 dark:text-rose-400",
												children: SYSTEM_SHORT_LABELS[entry.system]
											}),
											" ",
											"· ",
											entry.category,
											" · ",
											entry.sourceBook
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
										children: entry.title
									}), entry.levelOrCr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5",
										children: entry.levelOrCr
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
										children: entry.summary
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400",
										children: entry.mechanics.map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", m] }, idx))
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-400 truncate",
										children: entry.tags.join(" · ")
									}),
									entry.spellTemplate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onAddSpellToActiveCharacter(entry.spellTemplate);
											notifyAction(`Added ${entry.title} to your active character's spellbook.`);
										},
										className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Add to Character"]
									}),
									entry.monsterTemplate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onSpawnMonsterOnMap(entry.monsterTemplate, entry.system);
											notifyAction(`Spawned ${entry.monsterTemplate.name} onto the Combat Table.`);
										},
										className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-rose-700 text-xs font-medium hover:bg-rose-800 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), "Spawn on Map"]
									})
								]
							})]
						}, entry.id))
					}),
					entries.length > visibleLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center pt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setVisibleLimit((prev) => prev + ENTRIES_PAGE_SIZE),
							className: "min-h-[42px] px-5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800",
							children: [
								"Load ",
								Math.min(ENTRIES_PAGE_SIZE, entries.length - visibleLimit),
								" More Entries (",
								entries.length - visibleLimit,
								" remaining)"
							]
						})
					})
				]
			}) }),
			viewMode === "compare" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: comparisons.map((cmp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-medium text-rose-700 dark:text-rose-400",
						children: [cmp.category, " Comparison"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold text-slate-900 dark:text-slate-100",
						children: cmp.topic
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800",
						children: [
							"5e-2014",
							"5e-2024",
							"pf1e",
							"pf2e"
						].map((sys, idx) => {
							const ed = cmp.editions[sys];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: idx > 0 ? "pt-3 md:pt-0 md:pl-4" : "",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
										children: SYSTEM_LABELS[sys]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100 mt-1",
										children: ed.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed",
										children: ed.ruleSummary
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2.5 text-xs font-mono-tabular text-rose-700 dark:text-rose-400",
										children: ed.keyFormula
									})
								]
							}, sys);
						})
					})]
				}, cmp.id))
			}),
			viewMode === "books" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-8",
				children: groupedBooksByEdition.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-medium text-slate-800 dark:text-slate-200",
						children: "No sourcebooks match your current search or filter."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setQuery("");
							setSystemFilter("all");
							setBookTypeFilter("all");
						},
						className: "text-sm font-medium text-rose-700 dark:text-rose-400 hover:underline",
						children: "Reset sourcebook filters"
					})]
				}) : groupedBooksByEdition.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between border-b border-slate-200 dark:border-slate-800 pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold text-slate-900 dark:text-slate-100",
							children: SYSTEM_LABELS[group.system]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-xs text-slate-500 dark:text-slate-400",
							children: [
								group.items.length,
								" ",
								group.items.length === 1 ? "Book" : "Core & Complementary Books"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: group.items.map((book) => {
							const customPdf = customPdfs[book.id];
							const effectivePdfUrl = customPdf || book.pdfUrl;
							const isEditingPdf = editingPdfBookId === book.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-500 dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular font-semibold text-slate-700 dark:text-slate-200",
													children: book.shortCode
												}),
												" ",
												"·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: book.bookType === "Core Rulebook" ? "font-medium text-rose-700 dark:text-rose-400" : "font-medium text-sky-700 dark:text-sky-400",
													children: book.bookType
												}),
												" ",
												"· ",
												book.editionYear,
												" · ",
												book.license
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-lg font-semibold text-slate-900 dark:text-slate-100",
											children: book.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-slate-600 dark:text-slate-400 leading-relaxed",
											children: book.scopeSummary
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-slate-500 dark:text-slate-400 pt-1",
											children: book.highlights.join(" · ")
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setActivePdfBook(book),
													className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900 dark:bg-rose-700 text-white font-medium hover:bg-rose-800 whitespace-nowrap",
													children: [uploadedPdfs[book.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "w-3.5 h-3.5 shrink-0 text-emerald-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 shrink-0" }), uploadedPdfs[book.id] ? "Read Uploaded PDF" : "Read PDF"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: `/api/sourcebooks/${encodeURIComponent(book.id)}/pdf?download=1`,
													download: true,
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 shrink-0" }), "Download PDF"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: effectivePdfUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 font-medium hover:bg-rose-100 dark:hover:bg-rose-900/50 whitespace-nowrap",
													children: [customPdf ? "Custom PDF" : book.pdfLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 shrink-0" })]
												}),
												book.referenceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: book.referenceUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap",
													children: [book.referenceLabel ?? "Official Rules", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 shrink-0" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														if (isEditingPdf) {
															setEditingPdfBookId(null);
															setPdfError("");
														} else {
															setEditingPdfBookId(book.id);
															setPdfDraftUrl(customPdf ?? "");
															setPdfError("");
														}
													},
													className: "inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-3.5 h-3.5 shrink-0" }), customPdf ? "Edit PDF URL" : "Attach PDF"]
												})
											]
										}),
										isEditingPdf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col sm:flex-row gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "url",
													"aria-label": `Custom PDF URL for ${book.title}`,
													value: pdfDraftUrl,
													onChange: (e) => {
														setPdfDraftUrl(e.target.value);
														setPdfError("");
													},
													placeholder: "https://example.com/my-rulebook.pdf (leave blank to reset)",
													className: "flex-1 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleSaveCustomPdf(book),
													className: "px-3 py-1.5 rounded bg-slate-900 dark:bg-rose-700 text-white font-medium whitespace-nowrap",
													children: "Save URL"
												})]
											}), pdfError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-rose-600 dark:text-rose-400",
												children: pdfError
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-slate-500 dark:text-slate-400",
												children: book.entryCount > 0 ? `${book.entryCount} indexed ${book.entryCount === 1 ? "entry" : "entries"}` : "Available as Builder Source"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setQuery("");
													setCategoryFilter("all");
													setSystemFilter(book.system);
													setBookFilter(book.entryCount > 0 ? book.id : "all");
													setViewMode("entries");
												},
												className: "font-medium text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap",
												children: book.entryCount > 0 ? `Browse ${book.shortCode} Entries` : `Browse ${SYSTEM_SHORT_LABELS[book.system]} Entries`
											})]
										})
									]
								})]
							}, book.id);
						})
					})]
				}, group.system))
			}),
			activePdfBook && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourcebookPdfModal, {
				book: activePdfBook,
				uploadedPdf: uploadedPdfs[activePdfBook.id],
				customExternalUrl: customPdfs[activePdfBook.id],
				onClose: () => setActivePdfBook(null),
				onUploadedPdfChange: (bookId, info) => {
					setUploadedPdfs((prev) => {
						const next = { ...prev };
						if (info) next[bookId] = info;
						else delete next[bookId];
						return next;
					});
				}
			})
		]
	});
};
export { RulesLibraryView };
