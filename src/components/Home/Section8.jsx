import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as React from 'react';

const DEFAULT_CITIES = [
  {
    name: 'Amsterdam',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb:
      "Dodge a thousand bicycles, lose an afternoon to one canal bend, and swear you'll learn to say gezellig properly.",
  },
  {
    name: 'New Orleans',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb:
      'Iron balconies, brass on every corner and a breakfast that is mostly powdered sugar. Pace yourself. Nobody does.',
  },
  {
    name: 'Prague',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb:
      'Gothic towers, cheap pilsner and cobbles built to humble your shoes. Cross the bridge before the sun and the crowds do.',
  },
  {
    name: 'Lisbon',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb: 'Seven hills, one rattling yellow tram and a custard tart at every stop. Your calves will file a complaint.',
  },
  {
    name: 'Kyoto',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb:
      "Temple bells at dawn, vending machines at midnight. Bring socks without holes: you'll take your shoes off a lot.",
  },
  {
    name: 'Mexico City',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb: 'Tacos at 2 am, murals at noon, bunting overhead at all hours. Seven days is a warm-up, not a trip.',
  },
  {
    name: 'Istanbul',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb: 'Two continents, one ferry ride and more tea than you knew a person could hold. Haggle with a smile.',
  },
  {
    name: 'Marrakech',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb: "Every alley ends in a carved door or a rug you didn't plan to buy. Get lost on purpose; it's tradition.",
  },
  {
    name: 'Havana',
    image: '/image-from-rawpixel-id-28954198-png.png',
    blurb:
      'Pastel arcades, chrome-finned convertibles and a soundtrack spilling out of every window. Leave your phone in your pocket.',
  },
];

function cardSize(viewW) {
  const w = viewW < 520 ? Math.round(Math.min(300, viewW * 0.74)) : viewW < 1100 ? 268 : 300;
  const gap = viewW < 520 ? 14 : 20;
  return { w, gap, pitch: w + gap };
}

function cardIndexAt(scrollLeft, pitch, count) {
  return Math.max(0, Math.min(count - 1, Math.round(scrollLeft / pitch)));
}

function scrollFor(index, pitch, maxScroll) {
  return Math.max(0, Math.min(maxScroll, index * pitch));
}

function stepTo(scrollLeft, dir, pitch, count, maxScroll) {
  if (dir > 0 && scrollLeft >= maxScroll - 2) return cardIndexAt(scrollLeft, pitch, count);
  const here = scrollLeft / pitch;
  const next = dir > 0 ? Math.floor(here + 0.02) + 1 : Math.ceil(here - 0.02) - 1;
  return Math.max(0, Math.min(count - 1, next));
}

const prefersReduced = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Section8({
  title = 'Featured Cities',
  subtitle = "Places on Kedhareswer's radar right now. Going soon is a very good idea.",
  cities = DEFAULT_CITIES,
  accent = '#ee7454',
  cardColor = '#fbe8de',
  height = '680px',
  className,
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

  React.useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const measure = () => {
      const r = root.getBoundingClientRect();
      setSize(cardSize(r.width));
      const free = r.height - (headRef.current ? headRef.current.offsetHeight : 0) - 32 - 96;
      setCardH(Math.round(Math.max(400, Math.min(470, free))));
      const max = track.scrollWidth - track.clientWidth;
      setEdge({ start: track.scrollLeft <= 2, end: track.scrollLeft >= max - 2 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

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
    width: '100%',
    '--fcc-accent': accent,
    '--fcc-w': size.w + 'px',
    '--fcc-gap': size.gap + 'px',
    '--fcc-h': cardH + 'px',
    '--fcc-pic': picH + 'px',
    ...(cardColor !== '#fbe8de' ? { '--fcc-card': cardColor } : null),
  };

  return (
    <section
      ref={rootRef}
      className={
        'group/root ] relative flex w-full flex-col justify-center overflow-hidden rounded-xl [--fcc-card:#FFDDEE] [--fcc-gutter:max(20px,6%,calc((100%-1180px)/2))]' +
        (className ? ' ' + className : '')
      }
      style={rootStyle}
      data-seen={seen}
      aria-roledescription="carousel"
      aria-labelledby={id + '-title'}
    >
      <div
        ref={headRef}
        className="mb-[clamp(20px,2.4vw,28px)] flex items-center justify-between gap-5 px-(--fcc-gutter)"
      >
        <div>
          <h2 id={id + '-title'} className="heading-lg">
            {title}
          </h2>
          <p className="text-muted mt-3 text-base leading-relaxed sm:text-lg">{subtitle}</p>
        </div>
        <div className="flex flex-none gap-2.5">
          <button
            type="button"
            className="grid size-10.5 cursor-pointer place-items-center rounded-full border border-[#2b3033]/14 bg-white p-0 text-[#2b3033] shadow-[0_4px_12px_-6px_rgba(0,0,0,0.25)] transition-[border-color,color,opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--fcc-accent) hover:enabled:border-(--fcc-accent) hover:enabled:text-(--fcc-accent) active:enabled:scale-[0.94] disabled:cursor-default disabled:opacity-38 disabled:shadow-none motion-reduce:transition-none dark:border-[#efe8de]/18 dark:bg-[#16120e] dark:text-[#efe8de]"
            aria-label="Previous city"
            aria-controls={id + '-track'}
            disabled={edge.start}
            onClick={() => go(-1)}
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            type="button"
            className="grid size-10.5 cursor-pointer place-items-center rounded-full border border-[#2b3033]/14 bg-white p-0 text-[#2b3033] shadow-[0_4px_12px_-6px_rgba(0,0,0,0.25)] transition-[border-color,color,opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--fcc-accent) hover:enabled:border-(--fcc-accent) hover:enabled:text-(--fcc-accent) active:enabled:scale-[0.94] disabled:cursor-default disabled:opacity-38 disabled:shadow-none motion-reduce:transition-none dark:border-[#efe8de]/18 dark:bg-[#16120e] dark:text-[#efe8de]"
            aria-label="Next city"
            aria-controls={id + '-track'}
            disabled={edge.end}
            onClick={() => go(1)}
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        id={id + '-track'}
        className="group/track -mb-4.5 flex cursor-grab [touch-action:pan-x_pan-y] snap-x snap-mandatory scroll-pl-(--fcc-gutter) scrollbar-none gap-(--fcc-gap) overflow-x-auto overflow-y-hidden overscroll-x-contain px-(--fcc-gutter) pt-3.5 pb-9 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--fcc-accent) data-[drag=true]:cursor-grabbing data-[drag=true]:snap-none data-[drag=true]:select-none [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        role="group"
        aria-label={title + ': use the arrow keys to move one card'}
        onKeyDown={onKey}
        onScroll={sync}
      >
        {cities.map((c, i) => (
          <div
            key={c.name}
            className="w-(--fcc-w) flex-none snap-start"
            role="group"
            aria-roledescription="slide"
            aria-label={i + 1 + ' of ' + cities.length}
          >
            <div
              className="animate-fcc-enter [animation-play-state:paused] group-data-[seen=true]/root:[animation-play-state:running] motion-reduce:animate-none"
              style={{ animationDelay: (Math.min(i, 5) * 0.09).toFixed(2) + 's' }}
            >
              <a
                className="group/card relative flex h-(--fcc-h) flex-col overflow-hidden rounded-xl bg-(--fcc-card) px-6 pt-6.5 pb-0 text-inherit no-underline transition-[transform,box-shadow] duration-450 ease-[cubic-bezier(0.2,0.75,0.15,1)] group-data-[drag=true]/track:pointer-events-none hover:-translate-y-2 hover:shadow-[0_22px_34px_-22px_rgba(120,60,30,0.45)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--fcc-accent) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                href={c.href ?? '#' + c.image}
                draggable={false}
              >
                <h3 className="heading-md dark:text-background">{c.name}</h3>
                <p className="text-muted text-md">{c.blurb}</p>
                <div
                  className="relative -mx-6 mt-auto flex h-(--fcc-pic) items-end justify-center before:pointer-events-none before:absolute before:right-[8%] before:bottom-1.5 before:left-[8%] before:h-[42%] before:rounded-full before:bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--fcc-accent)_18%,transparent),transparent)] before:opacity-0 before:transition-opacity before:duration-500 before:content-[''] group-hover/card:before:opacity-100 motion-reduce:before:transition-none"
                  aria-hidden="true"
                >
                  <div className="relative transition-transform duration-600 ease-[cubic-bezier(0.2,0.75,0.15,1)] motion-reduce:transition-none motion-reduce:group-hover/card:translate-y-0">
                    <img
                      src={c.image}
                      alt=""
                      width={size.w}
                      height={Math.round(picH)}
                      draggable={false}
                      className="block max-w-none transition-[clip-path] duration-700 ease-[cubic-bezier(0.45,0.05,0.25,1)] select-none [-webkit-user-drag:none] [clip-path:inset(0_0_0_0)] dark:hue-rotate-180 dark:invert"
                      style={{
                        width: size.w,
                        height: picH,
                        maxWidth: 'none',
                        objectFit: 'contain',
                        objectPosition: '50% 100%',
                      }}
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
