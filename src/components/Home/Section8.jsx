import * as React from 'react';

const IMG_BASE = 'https://kedhar-components.pages.dev/featured-cities-carousel/';

const DEFAULT_CITIES = [
  {
    name: 'Amsterdam',
    image: 'amsterdam',
    blurb:
      "Dodge a thousand bicycles, lose an afternoon to one canal bend, and swear you'll learn to say gezellig properly.",
  },
  {
    name: 'New Orleans',
    image: 'new-orleans',
    blurb:
      'Iron balconies, brass on every corner and a breakfast that is mostly powdered sugar. Pace yourself. Nobody does.',
  },
  {
    name: 'Prague',
    image: 'prague',
    blurb:
      'Gothic towers, cheap pilsner and cobbles built to humble your shoes. Cross the bridge before the sun and the crowds do.',
  },
  {
    name: 'Lisbon',
    image: 'lisbon',
    blurb: 'Seven hills, one rattling yellow tram and a custard tart at every stop. Your calves will file a complaint.',
  },
  {
    name: 'Kyoto',
    image: 'kyoto',
    blurb:
      "Temple bells at dawn, vending machines at midnight. Bring socks without holes: you'll take your shoes off a lot.",
  },
  {
    name: 'Mexico City',
    image: 'mexico-city',
    blurb: 'Tacos at 2 am, murals at noon, bunting overhead at all hours. Seven days is a warm-up, not a trip.',
  },
  {
    name: 'Istanbul',
    image: 'istanbul',
    blurb: 'Two continents, one ferry ride and more tea than you knew a person could hold. Haggle with a smile.',
  },
  {
    name: 'Marrakech',
    image: 'marrakech',
    blurb: "Every alley ends in a carved door or a rug you didn't plan to buy. Get lost on purpose; it's tradition.",
  },
  {
    name: 'Havana',
    image: 'havana',
    blurb:
      'Pastel arcades, chrome-finned convertibles and a soundtrack spilling out of every window. Leave your phone in your pocket.',
  },
];

// #region track
/** Card geometry as a function of the row's visible width. */
function cardSize(viewW) {
  const w = viewW < 520 ? Math.round(Math.min(300, viewW * 0.74)) : viewW < 1100 ? 268 : 300;
  const gap = viewW < 520 ? 14 : 20;
  return { w, gap, pitch: w + gap };
}

/** Index of the card nearest the left edge for a given scroll offset. */
function cardIndexAt(scrollLeft, pitch, count) {
  return Math.max(0, Math.min(count - 1, Math.round(scrollLeft / pitch)));
}

/** Scroll offset for a card, clamped to the scrollable range. */
function scrollFor(index, pitch, maxScroll) {
  return Math.max(0, Math.min(maxScroll, index * pitch));
}

/** Next card index for a step of +1 / -1 from the current offset. */
function stepTo(scrollLeft, dir, pitch, count, maxScroll) {
  if (dir > 0 && scrollLeft >= maxScroll - 2) return cardIndexAt(scrollLeft, pitch, count);
  const here = scrollLeft / pitch;
  const next = dir > 0 ? Math.floor(here + 0.02) + 1 : Math.ceil(here - 0.02) - 1;
  return Math.max(0, Math.min(count - 1, next));
}
// #endregion track

const prefersReduced = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Section8({
  title = 'Featured Cities',
  subtitle = "Places on Kedhareswer's radar right now. Going soon is a very good idea.",
  cities = DEFAULT_CITIES,
  accent,
  cardColor,
  height = '680px',
  imageBase = IMG_BASE,
  className = '',
}) {
  const rootRef = React.useRef(null);
  const headRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const [size, setSize] = React.useState(() => cardSize(1200));
  const [cardH, setCardH] = React.useState(500);
  const [edge, setEdge] = React.useState({ start: true, end: false });
  const [seen, setSeen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const id = React.useId().replace(/:/g, '');

  // Card width and height follow the row's width and the section's height.
  React.useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const measure = () => {
      const r = root.getBoundingClientRect();
      setSize(cardSize(r.width));
      const headH = headRef.current ? headRef.current.offsetHeight : 0;
      const free = r.height - headH - 32 - 96;
      setCardH(Math.round(Math.max(400, Math.min(470, free))));
      const max = track.scrollWidth - track.clientWidth;
      setEdge({ start: track.scrollLeft <= 2, end: track.scrollLeft >= max - 2 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // Cards come in once, the first time the row is on screen.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReduced()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const sync = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setEdge({ start: track.scrollLeft <= 2, end: track.scrollLeft >= max - 2 });
    setActive(cardIndexAt(track.scrollLeft, size.pitch, cities.length));
  }, [size.pitch, cities.length]);

  const go = React.useCallback(
    (dir) => {
      const track = trackRef.current;
      if (!track) return;
      const max = track.scrollWidth - track.clientWidth;
      const to = stepTo(track.scrollLeft, dir, size.pitch, cities.length, max);
      track.scrollTo({ left: scrollFor(to, size.pitch, max), behavior: prefersReduced() ? 'auto' : 'smooth' });
    },
    [size.pitch, cities.length]
  );

  // Mouse drag with a little momentum; touch and pens use native scrolling.
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;
    let raf = 0;

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      cancelAnimationFrame(raf);
      down = true;
      moved = false;
      startX = lastX = e.clientX;
      startLeft = track.scrollLeft;
      lastT = performance.now();
      v = 0;
    };

    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        track.dataset.drag = 'true';
        track.setPointerCapture(e.pointerId);
      }
      if (!moved) return;
      const now = performance.now();
      v = (e.clientX - lastX) / Math.max(now - lastT, 1);
      lastX = e.clientX;
      lastT = now;
      track.scrollLeft = startLeft - dx;
    };

    const settle = () => {
      const max = track.scrollWidth - track.clientWidth;
      const here = track.scrollLeft / size.pitch;
      const glide = prefersReduced() ? 0 : -v * 180;
      const to = Math.round(here + glide / size.pitch);
      track.dataset.drag = 'false';
      track.scrollTo({ left: scrollFor(to, size.pitch, max), behavior: prefersReduced() ? 'auto' : 'smooth' });
    };

    const onUp = (e) => {
      if (!down) return;
      down = false;
      if (moved) {
        if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
        settle();
      }
    };

    const onClick = (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    track.addEventListener('pointerdown', onDown);
    track.addEventListener('pointermove', onMove);
    track.addEventListener('pointerup', onUp);
    track.addEventListener('pointercancel', onUp);
    track.addEventListener('click', onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('pointermove', onMove);
      track.removeEventListener('pointerup', onUp);
      track.removeEventListener('pointercancel', onUp);
      track.removeEventListener('click', onClick, true);
    };
  }, [size.pitch]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const track = trackRef.current;
      if (!track) return;
      const max = track.scrollWidth - track.clientWidth;
      track.scrollTo({ left: e.key === 'Home' ? 0 : max, behavior: prefersReduced() ? 'auto' : 'smooth' });
    }
  };

  const picH = Math.round(Math.min(size.w * 0.74, cardH - 236));
  const rootStyle = {
    height,
    '--fcc-w': `${size.w}px`,
    '--fcc-gap': `${size.gap}px`,
    '--fcc-h': `${cardH}px`,
    '--fcc-pic': `${picH}px`,
    ...(accent ? { '--primary': accent } : null),
    ...(cardColor ? { '--surface': cardColor } : null),
  };

  return (
    <section
      ref={rootRef}
      className={`group/carousel bg-background text-foreground relative flex w-full flex-col justify-center overflow-hidden [--fcc-gutter:max(1rem,6%,calc((100%-80rem)/2+2rem))] ${className}`}
      style={rootStyle}
      data-seen={seen}
      aria-roledescription="carousel"
      aria-labelledby={`${id}-title`}
    >
      <div ref={headRef} className="mb-5 flex items-center justify-between gap-5 px-(--fcc-gutter) sm:mb-7">
        <div>
          <h2 id={`${id}-title`} className="heading-lg">
            {title}
          </h2>
          <p className="text-lead mt-1.5">{subtitle}</p>
        </div>

        <div className="flex flex-none gap-2.5">
          <button
            type="button"
            className="border-border bg-background text-foreground hover:border-primary hover:text-primary focus-visible:ring-primary focus-visible:ring-offset-background grid size-10.5 place-items-center rounded-full border shadow-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:shadow-none motion-reduce:transition-none motion-reduce:active:scale-100"
            aria-label="Previous city"
            aria-controls={`${id}-track`}
            disabled={edge.start}
            onClick={() => go(-1)}
          >
            <svg
              className="size-3.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8.6 2.6 4.2 7l4.4 4.4" />
            </svg>
          </button>
          <button
            type="button"
            className="border-border bg-background text-foreground hover:border-primary hover:text-primary focus-visible:ring-primary focus-visible:ring-offset-background grid size-10.5 place-items-center rounded-full border shadow-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:shadow-none motion-reduce:transition-none motion-reduce:active:scale-100"
            aria-label="Next city"
            aria-controls={`${id}-track`}
            disabled={edge.end}
            onClick={() => go(1)}
          >
            <svg
              className="size-3.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5.4 2.6 9.8 7l-4.4 4.4" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        id={`${id}-track`}
        className="focus-visible:ring-primary -mb-4.5 flex cursor-grab touch-pan-x touch-pan-y snap-x snap-mandatory scroll-pl-(--fcc-gutter) scrollbar-none gap-(--fcc-gap) overflow-x-auto overflow-y-hidden overscroll-x-contain px-(--fcc-gutter) pt-3.5 pb-9 focus-visible:ring-2 focus-visible:outline-none data-[drag=true]:cursor-grabbing data-[drag=true]:snap-none data-[drag=true]:select-none data-[drag=true]:[&_a]:pointer-events-none [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        role="group"
        aria-label={`${title}: use the arrow keys to move one card`}
        onKeyDown={onKey}
        onScroll={sync}
      >
        {cities.map((c, i) => (
          <div
            key={c.name}
            className="w-(--fcc-w) flex-none snap-start"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${cities.length}`}
          >
            <div
              className="animate-fcc-enter group-data-[seen=false]/carousel:[animation-play-state:paused] group-data-[seen=true]/carousel:[animation-play-state:running] motion-reduce:animate-none"
              style={{ animationDelay: `${(Math.min(i, 5) * 0.09).toFixed(2)}s` }}
            >
              <a
                className="group border-border bg-surface rounded-card focus-visible:ring-primary relative flex h-(--fcc-h) flex-col overflow-hidden border px-6 pt-6.5 text-inherit no-underline transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-black/10 focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                href={c.href ?? `#${c.image}`}
                draggable={false}
              >
                <h3 className="heading-md">{c.name}</h3>
                <p className="text-body mt-3.5">{c.blurb}</p>

                <div className="relative -mx-6 mt-auto flex h-(--fcc-pic) items-end justify-center" aria-hidden="true">
                  <div className="pointer-events-none absolute inset-x-[8%] bottom-1.5 h-[42%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_18%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
                  <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                    <img
                      src={`${imageBase}${c.image}.webp`}
                      alt=""
                      width={size.w}
                      height={Math.round(picH)}
                      draggable={false}
                      className="block max-w-none object-contain object-bottom select-none dark:hue-rotate-180 dark:invert"
                      style={{ width: size.w, height: picH }}
                    />
                  </div>
                </div>
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {cities[active] ? cities[active].name : ''}
      </p>
    </section>
  );
}
