import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, TextAlignJustify, X } from 'lucide-react';
import { motion } from 'motion/react';

const MENU_EASE = 'power2.inOut';
const CONTENT_FADE_DELAY = 0.06;
const CONTENT_FADE_DURATION = 0.18;
const DEFAULT_TRANSITION_DIRECTION = 1;
const NO_INDEX = null;
const REDUCED_MOTION_FADE_DURATION = 0.16;

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const hasDropdownContent = (item) => Boolean(item?.customContent);

const getPaneHeight = (element) => {
  if (!element) {
    return 0;
  }

  return element.offsetHeight || element.scrollHeight || 0;
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

function ChevronDownIcon({ className = '' }) {
  return <ChevronDown className={className} />;
}

function MenuIcon({ className = '' }) {
  return <TextAlignJustify className={className} />;
}

function CloseIcon({ className = '' }) {
  return <X className={className} />;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const isVisible = (element) => {
  if (!element || element.hidden || element.closest('[inert]')) {
    return false;
  }

  const style = window.getComputedStyle(element);

  if (style.visibility === 'hidden' || style.visibility === 'collapse') {
    return false;
  }

  return element.getClientRects().length > 0;
};

const getFocusableElements = (container) => {
  if (!container) {
    return [];
  }

  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisible);
};

function useFocusTrap({ active, containerRef, initialFocusRef, onEscape }) {
  const onEscapeRef = useRef(onEscape);
  // eslint-disable-next-line react-hooks/refs
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) {
      return;
    }

    const container = containerRef.current;

    if (!container) {
      return;
    }

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusInitial = () => {
      const target = initialFocusRef?.current ?? getFocusableElements(container)[0] ?? container;

      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target === container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }

      target.focus();
    };

    const focusFrame = requestAnimationFrame(focusInitial);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscapeRef.current?.();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusable = getFocusableElements(container);

      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }

        return;
      }

      if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);

      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [active, containerRef, initialFocusRef]);
}

function DirectionalMegaMenu({ items, config, closeDelay, panelGap }) {
  const panelId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(NO_INDEX);
  const [nextIndex, setNextIndex] = useState(NO_INDEX);
  const [highlightedIndex, setHighlightedIndex] = useState(NO_INDEX);

  const panelRef = useRef(null);
  const viewportRef = useRef(null);
  const currentPaneRef = useRef(null);
  const nextPaneRef = useRef(null);
  const menuPanelRef = useRef(null);
  const triggerRefs = useRef([]);
  const closeTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const queuedIndexRef = useRef(NO_INDEX);
  const hasOpenedOnceRef = useRef(false);
  const visualIndexRef = useRef(NO_INDEX);
  const transitionDirectionRef = useRef(DEFAULT_TRANSITION_DIRECTION);
  const pointerInsideRef = useRef(false);

  const clearCloseTimer = () => {
    if (!closeTimerRef.current) {
      return;
    }

    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  };

  const resetMenuState = () => {
    setIsOpen(false);
    setCurrentIndex(NO_INDEX);
    setNextIndex(NO_INDEX);
    setHighlightedIndex(NO_INDEX);
    isAnimatingRef.current = false;
    queuedIndexRef.current = NO_INDEX;
    hasOpenedOnceRef.current = false;
    visualIndexRef.current = NO_INDEX;
    transitionDirectionRef.current = DEFAULT_TRANSITION_DIRECTION;
  };

  const killPanelTweens = () => {
    gsap.killTweensOf([
      menuPanelRef.current,
      panelRef.current,
      viewportRef.current,
      currentPaneRef.current,
      nextPaneRef.current,
    ]);
  };

  const restoreMenuPanel = () => {
    if (!menuPanelRef.current) {
      return;
    }

    gsap.killTweensOf(menuPanelRef.current);
    gsap.set(menuPanelRef.current, {
      opacity: 1,
      height: 'auto',
    });
  };

  const closeMenu = () => {
    clearCloseTimer();

    if (!menuPanelRef.current) {
      resetMenuState();
      return;
    }

    killPanelTweens();

    if (prefersReducedMotion()) {
      gsap.to(menuPanelRef.current, {
        opacity: 0,
        duration: REDUCED_MOTION_FADE_DURATION,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(menuPanelRef.current, {
            height: 0,
          });
          resetMenuState();
        },
      });
      return;
    }

    gsap.to(menuPanelRef.current, {
      opacity: 0,
      height: 0,
      duration: config.heightDuration,
      ease: config.heightEase,
      onComplete: resetMenuState,
    });
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      closeMenu();
    }, closeDelay);
  };

  const openMenuAt = (index) => {
    const item = items[index];

    if (!item || !hasDropdownContent(item)) {
      return;
    }

    restoreMenuPanel();
    setIsOpen(true);
    setCurrentIndex(index);
    setNextIndex(NO_INDEX);
    setHighlightedIndex(index);

    queuedIndexRef.current = NO_INDEX;
    isAnimatingRef.current = false;
    hasOpenedOnceRef.current = false;
    visualIndexRef.current = index;
    transitionDirectionRef.current = DEFAULT_TRANSITION_DIRECTION;
  };

  const requestSwitch = (index) => {
    const item = items[index];

    if (!item) {
      return;
    }

    clearCloseTimer();
    restoreMenuPanel();
    setHighlightedIndex(index);

    if (!hasDropdownContent(item)) {
      setHighlightedIndex(NO_INDEX);

      if (isOpen) {
        closeMenu();
      }

      return;
    }

    if (!isOpen || currentIndex === NO_INDEX) {
      openMenuAt(index);
      return;
    }

    if (index === currentIndex && nextIndex === NO_INDEX) {
      visualIndexRef.current = index;
      return;
    }

    if (index === nextIndex) {
      visualIndexRef.current = index;
      return;
    }

    const baseIndex =
      queuedIndexRef.current !== NO_INDEX
        ? queuedIndexRef.current
        : nextIndex !== NO_INDEX
          ? nextIndex
          : visualIndexRef.current !== NO_INDEX
            ? visualIndexRef.current
            : currentIndex;

    const direction = index > baseIndex ? 1 : -1;

    if (isAnimatingRef.current) {
      queuedIndexRef.current = index;
      visualIndexRef.current = index;
      transitionDirectionRef.current = direction;
      return;
    }

    visualIndexRef.current = index;
    transitionDirectionRef.current = direction;
    setNextIndex(index);
  };

  const onItemEnter = (index) => {
    const item = items[index];

    if (!hasDropdownContent(item)) {
      clearCloseTimer();
      setHighlightedIndex(NO_INDEX);

      if (isOpen) {
        closeMenu();
      }

      return;
    }

    requestSwitch(index);
  };

  const onWrapperMouseEnter = () => {
    pointerInsideRef.current = true;
    clearCloseTimer();
  };

  const onWrapperMouseLeave = () => {
    pointerInsideRef.current = false;
    scheduleClose();
  };

  const onWrapperKeyDown = (event) => {
    if (event.key !== 'Escape' || !isOpen) {
      return;
    }

    const trigger = currentIndex !== NO_INDEX ? triggerRefs.current[currentIndex] : null;
    closeMenu();
    trigger?.focus();
  };

  const onWrapperBlur = (event) => {
    const next = event.relatedTarget;

    if (!isOpen || pointerInsideRef.current) {
      return;
    }

    if (!next || !event.currentTarget.contains(next)) {
      scheduleClose();
    }
  };

  useIsomorphicLayoutEffect(() => {
    if (!isOpen || currentIndex === NO_INDEX || !panelRef.current || !viewportRef.current) {
      return;
    }

    if (!currentPaneRef.current) {
      return;
    }

    gsap.killTweensOf([menuPanelRef.current, panelRef.current, viewportRef.current]);

    const contentHeight = getPaneHeight(currentPaneRef.current);

    if (!hasOpenedOnceRef.current) {
      if (prefersReducedMotion()) {
        gsap.set(menuPanelRef.current, {
          height: 'auto',
          opacity: 0,
        });

        gsap.set(viewportRef.current, {
          height: contentHeight,
          opacity: 1,
        });

        gsap.to(menuPanelRef.current, {
          opacity: 1,
          duration: REDUCED_MOTION_FADE_DURATION,
          ease: 'power2.out',
          onComplete: () => {
            hasOpenedOnceRef.current = true;
          },
        });
        return;
      }

      gsap.set(menuPanelRef.current, {
        height: 0,
        opacity: 1,
      });

      gsap.set(viewportRef.current, {
        height: contentHeight,
        opacity: 0,
      });

      const timeline = gsap.timeline({
        onComplete: () => {
          hasOpenedOnceRef.current = true;
          gsap.set(viewportRef.current, { height: contentHeight, opacity: 1 });
        },
      });

      timeline
        .to(
          menuPanelRef.current,
          {
            height: 'auto',
            duration: config.heightDuration,
            ease: config.heightEase,
          },
          0
        )
        .to(
          viewportRef.current,
          {
            opacity: 1,
            duration: config.contentFadeDuration,
            ease: 'power2.out',
          },
          config.contentFadeDelay
        );

      return;
    }

    gsap.set(viewportRef.current, {
      height: contentHeight,
    });
  }, [
    config.contentFadeDelay,
    config.contentFadeDuration,
    config.heightDuration,
    config.heightEase,
    currentIndex,
    isOpen,
  ]);

  useIsomorphicLayoutEffect(() => {
    if (currentIndex === NO_INDEX || nextIndex !== NO_INDEX) {
      return;
    }

    if (!currentPaneRef.current || !viewportRef.current) {
      return;
    }

    const height = getPaneHeight(currentPaneRef.current);
    gsap.set(viewportRef.current, { height });
  }, [currentIndex, nextIndex]);

  useIsomorphicLayoutEffect(() => {
    if (nextIndex === NO_INDEX) {
      return;
    }

    if (!currentPaneRef.current || !nextPaneRef.current || !viewportRef.current) {
      return;
    }

    const currentElement = currentPaneRef.current;
    const nextElement = nextPaneRef.current;
    const currentHeight = getPaneHeight(currentElement);
    const nextHeight = getPaneHeight(nextElement);
    const targetIndex = nextIndex;
    const direction = transitionDirectionRef.current;
    const distance = config.distance;

    isAnimatingRef.current = true;

    gsap.killTweensOf([currentElement, nextElement, viewportRef.current]);

    if (prefersReducedMotion()) {
      gsap.set(currentElement, {
        position: 'absolute',
        inset: 0,
        x: 0,
        opacity: 0,
        zIndex: 1,
        pointerEvents: 'none',
      });

      gsap.set(nextElement, {
        position: 'absolute',
        inset: 0,
        x: 0,
        opacity: 1,
        zIndex: 2,
        pointerEvents: 'none',
      });

      gsap.set(viewportRef.current, {
        height: nextHeight,
      });

      setCurrentIndex(targetIndex);
      setNextIndex(NO_INDEX);
      isAnimatingRef.current = false;
      visualIndexRef.current = targetIndex;

      const queuedIndex = queuedIndexRef.current;
      queuedIndexRef.current = NO_INDEX;

      if (
        queuedIndex !== NO_INDEX &&
        queuedIndex !== targetIndex &&
        items[queuedIndex] &&
        hasDropdownContent(items[queuedIndex])
      ) {
        requestSwitch(queuedIndex);
      }

      return;
    }

    gsap.set(currentElement, {
      position: 'absolute',
      inset: 0,
      x: 0,
      opacity: 1,
      zIndex: 1,
      pointerEvents: 'none',
    });

    gsap.set(nextElement, {
      position: 'absolute',
      inset: 0,
      x: direction > 0 ? distance : -distance,
      opacity: config.fade ? 0 : 1,
      zIndex: 2,
      pointerEvents: 'none',
    });

    gsap.set(viewportRef.current, {
      height: currentHeight,
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(targetIndex);
        setNextIndex(NO_INDEX);
        isAnimatingRef.current = false;
        visualIndexRef.current = targetIndex;

        const queuedIndex = queuedIndexRef.current;
        queuedIndexRef.current = NO_INDEX;

        if (
          queuedIndex !== NO_INDEX &&
          queuedIndex !== targetIndex &&
          items[queuedIndex] &&
          hasDropdownContent(items[queuedIndex])
        ) {
          requestSwitch(queuedIndex);
        }
      },
    });

    timeline
      .to(
        viewportRef.current,
        {
          height: nextHeight,
          duration: config.heightDuration,
          ease: config.heightEase,
        },
        0
      )
      .to(
        currentElement,
        {
          x: direction > 0 ? -distance : distance,
          opacity: config.fade ? 0 : 1,
          duration: config.duration,
          ease: config.ease,
        },
        0
      )
      .to(
        nextElement,
        {
          x: 0,
          opacity: 1,
          duration: config.duration,
          ease: config.ease,
        },
        0
      );
  }, [
    config.distance,
    config.duration,
    config.ease,
    config.fade,
    config.heightDuration,
    config.heightEase,
    items,
    nextIndex,
  ]);

  useEffect(() => {
    const panel = panelRef.current;
    const viewport = viewportRef.current;
    const currentPane = currentPaneRef.current;
    const nextPane = nextPaneRef.current;

    return () => {
      clearCloseTimer();
      gsap.killTweensOf(panel);
      gsap.killTweensOf(viewport);
      gsap.killTweensOf([currentPane, nextPane]);
    };
  }, []);

  const expandedIndex = nextIndex !== NO_INDEX ? nextIndex : currentIndex;
  const triggerClassName =
    'link cursor-pointer flex items-center gap-1 rounded-full duration-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none';

  return (
    <div
      className="pointer-events-none absolute inset-0 z-50 hidden @3xl:block"
      onMouseEnter={onWrapperMouseEnter}
      onMouseLeave={onWrapperMouseLeave}
      onKeyDown={onWrapperKeyDown}
      onBlur={onWrapperBlur}
    >
      <nav aria-label="Main" className="flex h-full items-center justify-center">
        <ul className="pointer-events-auto flex items-center gap-1 @5xl:gap-3">
          {items.map((item, index) => {
            const isActive = highlightedIndex === index;
            const className = `${triggerClassName} ${isActive ? 'text-foreground' : ''}`;

            if (!hasDropdownContent(item)) {
              return (
                <li
                  key={item.label || index}
                  className="hover:bg-primary/5 rounded-full p-3 transition-colors duration-500 ease-in-out"
                >
                  <a href={item.href ?? '#'} onMouseEnter={() => onItemEnter(index)} className={className}>
                    {item.label}
                  </a>
                </li>
              );
            }

            return (
              <li key={item.label || index} className="rounded-full">
                <button
                  ref={(element) => {
                    triggerRefs.current[index] = element;
                  }}
                  type="button"
                  aria-expanded={isOpen && expandedIndex === index}
                  aria-controls={panelId}
                  onMouseEnter={() => onItemEnter(index)}
                  onClick={() => requestSwitch(index)}
                  className={`hover:bg-primary/5 p-3 transition-colors duration-500 ease-in-out ${className}`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {isOpen && currentIndex !== NO_INDEX && hasDropdownContent(items[currentIndex]) && (
        <div className="border-border absolute inset-x-0 rounded-xl" style={{ top: `calc(100% + ${panelGap}px)` }}>
          <div
            ref={menuPanelRef}
            id={panelId}
            role="region"
            aria-label={items[currentIndex]?.label}
            className="border-border pointer-events-auto w-full overflow-hidden rounded-xl"
          >
            <div
              ref={panelRef}
              className="border-border text-foreground bg-background w-full transform-gpu overflow-hidden rounded-xl border p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] @5xl:p-8 dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div ref={viewportRef} className="relative">
                <div key={`current-${currentIndex}`} ref={currentPaneRef} className="relative w-full">
                  {items[currentIndex]?.customContent || null}
                </div>

                {nextIndex !== NO_INDEX && hasDropdownContent(items[nextIndex]) && (
                  <div key={`next-${nextIndex}`} ref={nextPaneRef} className="absolute top-0 left-0 w-full">
                    {items[nextIndex]?.customContent || null}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileDirectionalMenu({ items, actions }) {
  const panelId = useId();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const containerRef = useRef(null);
  const toggleButtonRef = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveIndex(null);
  };

  useFocusTrap({
    active: isMenuOpen,
    containerRef,
    initialFocusRef: toggleButtonRef,
    onEscape: closeMenu,
  });

  // Close on outside tap
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const onPointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
        setActiveIndex(null);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isMenuOpen]);

  // Lock page scroll while the menu is open so the menu itself can scroll
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = documentElement.style.overflow;

    body.style.overflow = 'hidden';
    documentElement.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isMenuOpen]);

  // Auto-close if the screen grows into the desktop layout
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 48rem)');

    const onChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
        setActiveIndex(null);
      }
    };

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const onToggleMenu = () => {
    setIsMenuOpen((currentValue) => {
      const nextValue = !currentValue;

      if (!nextValue) {
        setActiveIndex(null);
      }

      return nextValue;
    });
  };

  const onToggleSection = (index) => {
    setActiveIndex((currentValue) => (currentValue === index ? null : index));
  };

  const rowClassName =
    'text-foreground hover:bg-foreground/5 focus-visible:ring-primary flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3.5 text-left text-base font-medium transition-colors duration-200 outline-none focus-visible:ring-2 motion-reduce:transition-none';

  return (
    <div ref={containerRef} className="flex items-center @3xl:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={onToggleMenu}
        className="text-foreground hover:bg-foreground/10 focus-visible:ring-primary flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 motion-reduce:transition-none"
        aria-expanded={isMenuOpen}
        aria-controls={panelId}
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
      >
        {isMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-6 w-6" />}
      </button>

      {/* Full-width sheet below the header bar. Scrolls internally. */}
      <div
        id={panelId}
        inert={!isMenuOpen}
        className={`border-border bg-background text-foreground absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b shadow-lg transition-[opacity,transform,visibility] duration-300 ease-in-out motion-reduce:transition-none ${
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex flex-col">
            {items.map((item, index) => {
              const isOpen = activeIndex === index;

              if (!hasDropdownContent(item)) {
                return (
                  <a key={item.label} href={item.href ?? '#'} className={rowClassName} onClick={closeMenu}>
                    {item.label}
                  </a>
                );
              }

              return (
                <section key={item.label} className="border-border border-b">
                  <button
                    type="button"
                    onClick={() => onToggleSection(index)}
                    className={rowClassName}
                    aria-expanded={isOpen}
                  >
                    <span>{item.label}</span>

                    <ChevronDownIcon
                      className={`text-lead h-4 w-4 transition-transform duration-300 ease-in-out motion-reduce:rotate-0 motion-reduce:transition-none ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* grid-rows trick: animates to the real content height, never clips */}
                  <div
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-3 pt-2 pb-6">{item.customContent}</div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {actions ? <div className="mt-5 flex flex-col gap-2 px-3 [&>.btn]:w-full">{actions}</div> : null}
        </div>
      </div>
    </div>
  );
}

export default function DirectionalMenu({
  items = [],
  logo,
  actions,
  panelGap = 20,
  closeDelay = 80,
  duration = 0.35,
  distance = 100,
  className = '',
}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('hero-section');
      if (!hero) {
        setHidden(false);
        return;
      }

      const rect = hero.getBoundingClientRect();
      const inHero = rect.bottom > 80; // 80px ≈ header height
      const isScrollingHero = window.scrollY > 20;

      // Visible at the very top (y <= 20), hidden while scrolling the hero,
      // and visible again once you reach the second section.
      // (Use `setHidden(inHero)` instead if you want it hidden at y = 0 too.)
      setHidden(inHero && isScrollingHero);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const config = useMemo(
    () => ({
      contentFadeDelay: CONTENT_FADE_DELAY,
      contentFadeDuration: CONTENT_FADE_DURATION,
      distance,
      duration,
      ease: MENU_EASE,
      fade: true,
      heightDuration: duration,
      heightEase: MENU_EASE,
    }),
    [distance, duration]
  );

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`border-border bg-background @container fixed inset-x-0 top-0 z-40 w-full border-b ${
          hidden ? 'pointer-events-none' : ''
        } ${className}`}
      >
        {/* <div className="relative mx-auto flex h-16 w-full items-center justify-between gap-4 px-4 @3xl:h-19 @3xl:px-6"> */}
        <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 @3xl:h-19 @3xl:px-6">
          <div className="flex shrink-0 items-center">{logo}</div>

          <DirectionalMegaMenu items={items} config={config} closeDelay={closeDelay} panelGap={panelGap} />

          <div className="flex items-center gap-2">
            {actions ? <div className="hidden items-center gap-2 @3xl:flex">{actions}</div> : null}
            <MobileDirectionalMenu items={items} actions={actions} />
          </div>
        </div>
      </motion.header>

      <div aria-hidden="true" className="@container w-full">
        <div className="h-16 @3xl:h-19" />
      </div>
    </>
  );
}
