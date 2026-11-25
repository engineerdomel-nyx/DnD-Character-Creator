import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CHARACTER_SHEET_PANELS,
  applyEdgeResistance,
  clampPanelIndex,
  resolveSwipeAxisLock,
  resolveSwipeTargetIndex,
  stepPanelIndex,
  type CharacterSheetPanelId,
  type SwipeAxisLock,
} from '../engine/characterSheetPanels';

export interface CharacterSheetSlide {
  id: CharacterSheetPanelId;
  countLabel?: string;
  content: React.ReactNode;
}

interface CharacterSheetCarouselProps {
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  slides: CharacterSheetSlide[];
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      'input, textarea, select, option, button, a, label, [role="button"], [contenteditable="true"]'
    )
  );
}

export const CharacterSheetCarousel: React.FC<CharacterSheetCarouselProps> = ({
  activeIndex,
  onChangeIndex,
  slides,
}) => {
  const safeIndex = clampPanelIndex(activeIndex);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [previousIndex, setPreviousIndex] = useState(safeIndex);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const transitionTimerRef = useRef<number | null>(null);

  const gestureRef = useRef<{
    active: boolean;
    source: 'touch' | 'mouse';
    startX: number;
    startY: number;
    startTime: number;
    axis: SwipeAxisLock;
    lastDx: number;
  }>({
    active: false,
    source: 'touch',
    startX: 0,
    startY: 0,
    startTime: 0,
    axis: 'undecided',
    lastDx: 0,
  });

  // Track previous slide during transitions so outgoing & incoming slides remain visible while sliding
  const prevActiveRef = useRef(safeIndex);
  useEffect(() => {
    if (prevActiveRef.current !== safeIndex) {
      setPreviousIndex(prevActiveRef.current);
      prevActiveRef.current = safeIndex;
      setIsTransitioning(true);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
        setPreviousIndex(safeIndex);
      }, 280);
    }
  }, [safeIndex]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Keep active tab scrolled smoothly into view inside the horizontal tab bar
  useEffect(() => {
    const activeTabEl = tabRefs.current[safeIndex];
    if (activeTabEl && typeof activeTabEl.scrollIntoView === 'function') {
      activeTabEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [safeIndex]);

  function goToIndex(nextIndex: number) {
    const clamped = clampPanelIndex(nextIndex);
    if (clamped !== safeIndex) {
      onChangeIndex(clamped);
    }
  }

  function handleStep(delta: -1 | 1) {
    goToIndex(stepPanelIndex(safeIndex, delta, false));
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToIndex(CHARACTER_SHEET_PANELS.length - 1);
    }
  }

  // Touch swipe handlers (work everywhere on the sheet, yielding cleanly to vertical scroll)
  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    // Allow horizontal scroll inside explicitly scrollable nested containers (e.g. wide tables)
    if (
      e.target instanceof HTMLElement &&
      e.target.closest('[data-carousel-ignore-swipe="true"]')
    ) {
      return;
    }
    gestureRef.current = {
      active: true,
      source: 'touch',
      startX: t.clientX,
      startY: t.clientY,
      startTime: performance.now(),
      axis: 'undecided',
      lastDx: 0,
    };
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    const g = gestureRef.current;
    if (!g.active || g.source !== 'touch' || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - g.startX;
    const dy = t.clientY - g.startY;

    if (g.axis === 'undecided') {
      const resolved = resolveSwipeAxisLock(dx, dy, 10);
      if (resolved === 'undecided') return;
      g.axis = resolved;
      if (resolved === 'horizontal') {
        setIsDragging(true);
      }
    }

    if (g.axis === 'horizontal') {
      g.lastDx = dx;
      setDragOffsetPx(applyEdgeResistance(safeIndex, dx));
    }
  }

  function finishGesture() {
    const g = gestureRef.current;
    if (!g.active) return;
    const wasHorizontal = g.axis === 'horizontal';
    const dx = g.lastDx;
    const elapsed = performance.now() - g.startTime;

    g.active = false;
    g.axis = 'undecided';
    g.lastDx = 0;

    setIsDragging(false);
    setDragOffsetPx(0);

    if (wasHorizontal) {
      const targetIndex = resolveSwipeTargetIndex(safeIndex, dx, elapsed);
      if (targetIndex !== safeIndex) {
        onChangeIndex(targetIndex);
      }
    }
  }

  // Mouse drag support for desktop users who drag directly on panel whitespace
  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    if (isInteractiveTarget(e.target)) return;
    if (
      e.target instanceof HTMLElement &&
      e.target.closest('[data-carousel-ignore-swipe="true"]')
    ) {
      return;
    }
    gestureRef.current = {
      active: true,
      source: 'mouse',
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      axis: 'undecided',
      lastDx: 0,
    };
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const g = gestureRef.current;
    if (!g.active || g.source !== 'mouse') return;
    if ((e.buttons & 1) === 0) {
      finishGesture();
      return;
    }
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;

    if (g.axis === 'undecided') {
      const resolved = resolveSwipeAxisLock(dx, dy, 14);
      if (resolved === 'undecided') return;
      g.axis = resolved;
      if (resolved === 'horizontal') {
        setIsDragging(true);
      }
    }

    if (g.axis === 'horizontal') {
      g.lastDx = dx;
      setDragOffsetPx(applyEdgeResistance(safeIndex, dx));
    }
  }

  const activeMeta = CHARACTER_SHEET_PANELS[safeIndex];
  const prevMeta = safeIndex > 0 ? CHARACTER_SHEET_PANELS[safeIndex - 1] : null;
  const nextMeta =
    safeIndex < CHARACTER_SHEET_PANELS.length - 1
      ? CHARACTER_SHEET_PANELS[safeIndex + 1]
      : null;

  return (
    <div className="space-y-3">
      {/* D&D Beyond Horizontal Section Navigation Bar with Left / Right Slide Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="flex items-center border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            aria-label={
              prevMeta ? `Slide left to ${prevMeta.label}` : 'At first section'
            }
            disabled={!prevMeta}
            onClick={() => handleStep(-1)}
            className="min-h-[46px] min-w-[44px] flex items-center justify-center border-r border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-rose-700 dark:hover:text-rose-400 disabled:opacity-30 disabled:pointer-events-none transition-colors shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            role="tablist"
            aria-label="Character sheet sections"
            onKeyDown={handleTabKeyDown}
            className="flex-1 flex items-stretch overflow-x-auto no-scrollbar scroll-smooth"
          >
            {CHARACTER_SHEET_PANELS.map((panel, idx) => {
              const isActive = idx === safeIndex;
              const slideData = slides.find((s) => s.id === panel.id);
              return (
                <button
                  key={panel.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`sheet-tab-${panel.id}`}
                  aria-selected={isActive}
                  aria-controls={`sheet-panel-${panel.id}`}
                  onClick={() => goToIndex(idx)}
                  className={`relative min-h-[46px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                    isActive
                      ? 'text-rose-700 dark:text-rose-400 font-semibold bg-rose-50/40 dark:bg-rose-950/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="hidden sm:inline">{panel.label}</span>
                  <span className="sm:hidden">{panel.shortLabel}</span>
                  {slideData?.countLabel && (
                    <span className="font-mono-tabular text-[11px] opacity-75">
                      ({slideData.countLabel})
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-rose-700 dark:bg-rose-500"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label={
              nextMeta ? `Slide right to ${nextMeta.label}` : 'At last section'
            }
            disabled={!nextMeta}
            onClick={() => handleStep(1)}
            className="min-h-[46px] min-w-[44px] flex items-center justify-center border-l border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-rose-700 dark:hover:text-rose-400 disabled:opacity-30 disabled:pointer-events-none transition-colors shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Subtle Section Context Bar */}
        <div className="px-4 py-2 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="min-w-0 truncate">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {activeMeta.label}
            </span>
            <span className="hidden sm:inline"> · {activeMeta.description}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline text-[11px]">
              Swipe or click arrows to slide
            </span>
            <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
              {safeIndex + 1} / {CHARACTER_SHEET_PANELS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Sliding Viewport */}
      <div
        data-testid="sheet-carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={finishGesture}
        onTouchCancel={finishGesture}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={finishGesture}
        onMouseLeave={() => {
          if (gestureRef.current.active && gestureRef.current.source === 'mouse') {
            finishGesture();
          }
        }}
        className={`overflow-x-hidden rounded-xl touch-pan-y ${
          isDragging ? 'select-none cursor-grabbing' : ''
        }`}
      >
        <div
          data-testid="sheet-carousel-track"
          className={`flex items-start will-change-transform ${
            isDragging
              ? 'transition-none'
              : 'transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none'
          }`}
          style={{
            transform: `translate3d(calc(${-safeIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
          }}
        >
          {CHARACTER_SHEET_PANELS.map((panel, idx) => {
            const slideData = slides.find((s) => s.id === panel.id);
            const isActive = idx === safeIndex;
            const isVisibleDuringMotion =
              isActive ||
              ((isDragging || isTransitioning) &&
                (Math.abs(idx - safeIndex) <= 1 || idx === previousIndex));

            return (
              <section
                key={panel.id}
                id={`sheet-panel-${panel.id}`}
                role="tabpanel"
                aria-labelledby={`sheet-tab-${panel.id}`}
                aria-hidden={!isActive}
                className={`w-full shrink-0 transition-opacity duration-200 motion-reduce:transition-none ${
                  isActive
                    ? 'opacity-100'
                    : isVisibleDuringMotion
                      ? 'opacity-70 max-h-[800px] overflow-hidden pointer-events-none'
                      : 'h-0 overflow-hidden opacity-0 pointer-events-none'
                }`}
              >
                {slideData?.content}
              </section>
            );
          })}
        </div>
      </div>

      {/* Bottom Thumb-Zone Slide Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!prevMeta}
          onClick={() => handleStep(-1)}
          className="min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span className="truncate max-w-[110px] sm:max-w-[160px]">
            {prevMeta ? prevMeta.shortLabel : 'Start'}
          </span>
        </button>

        {/* Pager Indicators */}
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Slide page indicators"
        >
          {CHARACTER_SHEET_PANELS.map((panel, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={panel.id}
                type="button"
                aria-label={`Jump to ${panel.label}`}
                onClick={() => goToIndex(idx)}
                className="min-h-[36px] min-w-[20px] sm:min-w-[24px] flex items-center justify-center group"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    active
                      ? 'w-5 h-2 bg-rose-700 dark:bg-rose-500'
                      : 'w-2 h-2 bg-slate-300 dark:bg-slate-700 group-hover:bg-slate-400 dark:group-hover:bg-slate-500'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!nextMeta}
          onClick={() => handleStep(1)}
          className="min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap"
        >
          <span className="truncate max-w-[110px] sm:max-w-[160px]">
            {nextMeta ? nextMeta.shortLabel : 'End'}
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};
