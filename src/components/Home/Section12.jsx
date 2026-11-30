// // import * as React from 'react';
// // import { motion } from 'motion/react';
// // import { cn } from '../../lib/utils';

// // /* ---------- Small helpers ---------- */
// // const wrap = (i, n) => (n ? ((i % n) + n) % n : 0);
// // const pad2 = (n) => (n < 10 ? '0' + n : String(n));
// // const pageCount = (total, perPage) => Math.max(1, Math.ceil(total / Math.max(1, perPage)));

// // /** Testimonial indices on a page. A short last page borrows from the start, so no tile is empty. */
// // function itemsOnPage(total, perPage, page) {
// //   const out = [];
// //   if (!total) return out;
// //   for (let r = 0; r < perPage; r++) out.push(wrap(page * perPage + r, total));
// //   return out;
// // }

// // /** Which half of a row the colour field holds. Alternates by row and page (the checkerboard). */
// // const fieldSide = (page, row) => ((page + row) % 2 === 0 ? 'start' : 'end');

// // /** Which tone a row uses. Two rows keep their tones; a single row alternates per page. */
// // function fieldTone(page, row, perPage) {
// //   if (perPage > 1) return row % 2 === 0 ? 'a' : 'b';
// //   return page % 2 === 0 ? 'a' : 'b';
// // }

// // /** Keep the first visible testimonial on screen when the row count changes. */
// // const remapPage = (page, fromPer, toPer, total) =>
// //   wrap(Math.floor((page * fromPer) / Math.max(1, toPer)), pageCount(total, toPer));

// // /** Starting type size by quote length; the tile then fits it to its own height. */
// // function quoteSize(quote) {
// //   const n = quote.length;
// //   return n <= 120 ? 'l' : n <= 200 ? 'm' : 's';
// // }

// // /** Largest integer in [lo, hi] for which fits() holds (binary search). */
// // function fitSize(lo, hi, fits) {
// //   let a = Math.ceil(lo);
// //   let b = Math.floor(hi);
// //   if (b <= a) return a;
// //   if (fits(b)) return b;
// //   while (b - a > 1) {
// //     const mid = (a + b) >> 1;
// //     if (fits(mid)) a = mid;
// //     else b = mid;
// //   }
// //   return a;
// // }

// // /** Width-based srcset for images.unsplash.com URLs; empty for any other host. */
// // function unsplashSrcSet(url) {
// //   if (!/^https:\/\/images\.unsplash\.com\//.test(url)) return '';
// //   const base = url.replace(/([?&])w=\d+&?/, '$1').replace(/[?&]$/, '');
// //   const sep = base.includes('?') ? '&' : '?';
// //   return [600, 1200, 1800].map((w) => `${base}${sep}w=${w} ${w}w`).join(', ');
// // }

// // function initials(name) {
// //   const parts = name.trim().split(/\s+/).filter(Boolean);
// //   if (!parts.length) return '';
// //   const first = parts[0][0] || '';
// //   const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
// //   return (first + last).toUpperCase();
// // }

// // /* ---------- Icons ---------- */
// // function Arrow({ dir }) {
// //   return (
// //     <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
// //       <path
// //         d={dir === 'next' ? 'M3 9h11M10 4.5 14.5 9 10 13.5' : 'M15 9H4M8 4.5 3.5 9 8 13.5'}
// //         stroke="currentColor"
// //         strokeWidth="1.6"
// //         strokeLinecap="round"
// //         strokeLinejoin="round"
// //       />
// //     </svg>
// //   );
// // }

// // function PlayPause({ playing }) {
// //   return playing ? (
// //     <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
// //       <rect x="3" y="2.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
// //       <rect x="8.4" y="2.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
// //     </svg>
// //   ) : (
// //     <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
// //       <path d="M4 2.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5Z" fill="currentColor" />
// //     </svg>
// //   );
// // }

// // /* ---------- Data ---------- */
// // const U = 'https://images.unsplash.com/';
// // const Q = '?auto=format&fit=crop&w=1200&q=80';

// // const DEFAULT_TESTIMONIALS = [
// //   {
// //     quote:
// //       'I came in limping and sure I would have to give up running. They traced it to my hips, not my knee, and I ran my first 10k in April.',
// //     name: 'Ellie Marsh',
// //     context: "Runner's knee, six sessions",
// //     photo: U + 'photo-1438761681033-6461ffad8d80' + Q,
// //     alt: 'Ellie, a woman with shoulder-length auburn hair, outdoors by a lake',
// //     focus: '50% 30%',
// //   },
// //   {
// //     quote:
// //       'I assumed a stiff shoulder was just part of getting older. Three months on I can reach the top shelf and lift my granddaughter again.',
// //     name: 'Graham Whitlock',
// //     context: 'Frozen shoulder, after a fall',
// //     photo: U + 'photo-1472099645785-5658abf4ff4e' + Q,
// //     alt: 'Graham, a grey-haired man with glasses and a green polo shirt',
// //     focus: '50% 45%',
// //   },
// //   {
// //     quote:
// //       'Twelve minutes of exercises before work, and the ache I had lived with for two years is gone. No gadgets, no upsell, just a plan I could keep.',
// //     name: 'Priya Nair',
// //     context: 'Desk-job back pain',
// //     photo: U + 'photo-1494790108377-be9c29b29330' + Q,
// //     alt: 'Priya, a laughing woman with long dark hair in a red sweater',
// //     focus: '50% 18%',
// //   },
// //   {
// //     quote: 'Back on the pitch in five weeks, and they taught me the warm-up that has kept the ankle quiet all season.',
// //     name: 'Daniel Osei',
// //     context: 'Ankle sprain, Sunday league',
// //     photo: U + 'photo-1507003211169-0a1dd7228f2d' + Q,
// //     alt: 'Daniel, a smiling man with short dark hair in a white T-shirt',
// //     focus: '50% 18%',
// //   },
// //   {
// //     quote:
// //       'The first appointment where someone actually listened. A calm room, a clear plan, and an email the next morning to check how I was doing.',
// //     name: 'Hannah Cole',
// //     context: 'Pelvic pain in pregnancy',
// //     photo: U + 'photo-1544005313-94ddf0286df2' + Q,
// //     alt: 'Hannah, a woman with long dark hair looking at the camera',
// //     focus: '50% 30%',
// //   },
// //   {
// //     quote:
// //       'Six weeks after my hip replacement I walked the whole coast path to the harbour. My surgeon asked who my physio was.',
// //     name: 'Marcus Bell',
// //     context: 'Hip replacement recovery',
// //     photo: U + 'photo-1500648767791-00dcc994a43e' + Q,
// //     alt: 'Marcus, a man with a short beard smiling in daylight',
// //     focus: '50% 30%',
// //   },
// // ];

// // const ROW_STAGGER_MS = 90;
// // const TIMING = {
// //   auto: { cover: 420, reveal: 680, rise: 560, lead: 30 },
// //   user: { cover: 300, reveal: 500, rise: 420, lead: 0 },
// // };

// // const EASE = [0.23, 1, 0.32, 1];
// // const SWEEP_EASE = 'cubic-bezier(0.77, 0, 0.175, 1)';
// // const OUT_EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

// // const TONE = {
// //   a: 'bg-primary text-white',
// //   b: 'bg-accent text-foreground',
// // };

// // // Portraits already decoded once skip the fade on later visits.
// // const LOADED = new Set();

// // const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

// // /** Geometry of a half-tile: left/right on wide containers, top/bottom when stacked. */
// // const half = (at, narrow) =>
// //   narrow
// //     ? cn('absolute inset-x-0 h-1/2', at === 'start' ? 'top-0' : 'bottom-0')
// //     : cn('absolute inset-y-0 w-1/2', at === 'start' ? 'left-0' : 'right-0');

// // /* ---------- Rise-in wrapper ---------- */
// // function Rise({ as = 'div', animate, delay, duration, className, style, children }) {
// //   const Comp = motion[as];
// //   return (
// //     <Comp
// //       className={className}
// //       style={style}
// //       initial={animate ? { opacity: 0, y: 16 } : false}
// //       animate={{ opacity: 1, y: 0 }}
// //       transition={{ duration: duration / 1000, ease: EASE, delay: delay / 1000 }}
// //     >
// //       {children}
// //     </Comp>
// //   );
// // }

// // /* ---------- Portrait ---------- */
// // function Portrait({ t, settle, eager, narrow, revealMs }) {
// //   const cached = !!t.photo && LOADED.has(t.photo);
// //   const [loaded, setLoaded] = React.useState(cached);
// //   const [failed, setFailed] = React.useState(false);
// //   const imgRef = React.useRef(null);

// //   useIsoLayoutEffect(() => {
// //     const el = imgRef.current;
// //     if (el && el.complete && el.naturalWidth > 0) {
// //       if (t.photo) LOADED.add(t.photo);
// //       setLoaded(true);
// //     }
// //   }, [t.photo]);

// //   const showFallback = !t.photo || failed;

// //   return (
// //     <motion.div
// //       className="absolute inset-0"
// //       initial={settle ? { scale: 1.08 } : false}
// //       animate={{ scale: 1 }}
// //       transition={{ duration: (revealMs * 1.9) / 1000, ease: EASE }}
// //     >
// //       <div
// //         className="bg-muted text-foreground absolute inset-0 grid place-items-center"
// //         aria-hidden={t.stat ? undefined : true}
// //       >
// //         {showFallback &&
// //           (t.logo ? (
// //             <img
// //               className="h-[34%] w-[46%] object-contain"
// //               src={t.logo}
// //               alt=""
// //               width={320}
// //               height={160}
// //               draggable={false}
// //             />
// //           ) : t.stat ? (
// //             <p className="grid justify-items-center gap-2.5 p-6 text-center">
// //               <b className="heading-xl">{t.stat.value}</b>
// //               <span className="text-body max-w-[22ch]">{t.stat.label}</span>
// //             </p>
// //           ) : (
// //             <span
// //               className="font-semibold tracking-tighter italic opacity-90 select-none"
// //               style={{ fontSize: narrow ? 'clamp(72px, 26cqi, 150px)' : 'clamp(72px, 12cqi, 190px)', lineHeight: 1 }}
// //             >
// //               {initials(t.name)}
// //             </span>
// //           ))}
// //       </div>

// //       {t.photo && !failed ? (
// //         <img
// //           ref={imgRef}
// //           src={t.photo}
// //           srcSet={unsplashSrcSet(t.photo) || undefined}
// //           sizes="(max-width: 720px) 100vw, 50vw"
// //           alt={t.alt || 'Portrait of ' + t.name}
// //           width={1200}
// //           height={1200}
// //           decoding="async"
// //           loading={eager ? 'eager' : 'lazy'}
// //           draggable={false}
// //           onLoad={() => {
// //             LOADED.add(t.photo);
// //             setLoaded(true);
// //           }}
// //           onError={() => setFailed(true)}
// //           className={cn(
// //             'absolute inset-0 size-full max-w-none object-cover transition-opacity duration-300 motion-reduce:transition-none',
// //             loaded ? 'opacity-100' : 'opacity-0',
// //             cached && 'transition-none'
// //           )}
// //           style={{ objectPosition: t.focus || '50% 35%' }}
// //         />
// //       ) : null}
// //     </motion.div>
// //   );
// // }

// // /* ---------- Quote tile (type is fitted to the tile height) ---------- */
// // function QuoteTile({ t, side, narrow, animate, delay, lead, rise, phase, coverMs, onFitted, contentKey }) {
// //   const figRef = React.useRef(null);
// //   const wordsRef = React.useRef(null);
// //   const size = quoteSize(t.quote);

// //   const fit = React.useCallback(() => {
// //     const fig = figRef.current;
// //     const words = wordsRef.current;
// //     if (!fig || !words) return;
// //     const cs = getComputedStyle(fig);
// //     const availH = fig.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
// //     const availW = fig.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
// //     if (availH <= 0 || availW <= 0) return;

// //     const cap = narrow ? { l: 30, m: 27, s: 24 }[size] : { l: 50, m: 42, s: 35 }[size];
// //     const hi = Math.min(cap, availW / (narrow ? 11 : 12));
// //     const set = (n) => fig.style.setProperty('--cq-fs', n + 'px');

// //     const best = fitSize(15, hi, (n) => {
// //       set(n);
// //       return words.offsetHeight <= availH;
// //     });
// //     set(best);
// //     fig.dataset.fit = String(best);
// //     onFitted();
// //   }, [narrow, size, onFitted]);

// //   useIsoLayoutEffect(() => {
// //     fit();
// //   }, [fit, t.quote, t.name, t.context]);

// //   React.useEffect(() => {
// //     const fig = figRef.current;
// //     if (!fig || typeof ResizeObserver === 'undefined') return;
// //     const ro = new ResizeObserver(() => fit());
// //     ro.observe(fig);
// //     return () => ro.disconnect();
// //   }, [fit]);

// //   const covering = phase === 'cover';
// //   const edge = 'clamp(28px, 5cqi, 96px)';

// //   return (
// //     <div
// //       ref={figRef}
// //       data-quote=""
// //       className={cn(half(side, narrow), 'z-2 flex flex-col items-center justify-center')}
// //       style={
// //         narrow
// //           ? { padding: 24, alignItems: 'stretch' }
// //           : {
// //               padding: `clamp(48px, 5cqi, 88px) ${edge}`,
// //               paddingLeft: `max(${edge}, calc(var(--cq-fs, 30px) * 1.45 + 16px))`,
// //             }
// //       }
// //     >
// //       <div
// //         ref={wordsRef}
// //         className="relative max-w-full"
// //         style={{
// //           opacity: covering ? 0 : 1,
// //           transform: covering ? 'translateY(-8px)' : 'none',
// //           transition: 'opacity 160ms ease, transform 160ms ease',
// //           transitionDelay: covering ? `${coverMs - 130 + delay}ms` : '0ms',
// //         }}
// //       >
// //         <div key={contentKey} className="relative">
// //           <Rise
// //             as="span"
// //             animate={animate}
// //             delay={delay + lead}
// //             duration={rise}
// //             className={cn(
// //               'pointer-events-none opacity-30 select-none',
// //               narrow ? 'block' : 'absolute top-[-0.06em] left-[-0.6em]'
// //             )}
// //             style={{
// //               fontSize: 'calc(var(--cq-fs, 30px) * 2.4)',
// //               lineHeight: 0.8,
// //               ...(narrow ? { height: '0.4em', marginBottom: '0.12em' } : {}),
// //             }}
// //           >
// //             {'\u201C'}
// //           </Rise>

// //           <blockquote className="m-0">
// //             <Rise
// //               as="p"
// //               animate={animate}
// //               delay={delay + lead + 40}
// //               duration={rise}
// //               className="tracking-tight text-pretty"
// //               style={{
// //                 fontSize: 'var(--cq-fs, 30px)',
// //                 lineHeight: size === 'l' ? 1.13 : size === 'm' ? 1.15 : 1.18,
// //                 maxWidth: narrow ? 'none' : size === 'l' ? '27ch' : size === 'm' ? '30ch' : '33ch',
// //               }}
// //             >
// //               {t.quote}
// //             </Rise>
// //           </blockquote>

// //           <Rise
// //             as="div"
// //             animate={animate}
// //             delay={delay + lead + 120}
// //             duration={rise}
// //             className="text-sm leading-snug"
// //             style={{ marginTop: 'clamp(16px, calc(var(--cq-fs, 30px) * 0.8), 32px)' }}
// //           >
// //             <span className="block font-semibold">{t.name}</span>
// //             {t.context ? <span className="block opacity-80">{t.context}</span> : null}
// //           </Rise>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ---------- Main component ---------- */
// // export default function CheckerQuiltTestimonials({
// //   testimonials = DEFAULT_TESTIMONIALS,
// //   heading = 'Back on their feet, in their own words.',
// //   cta,
// //   rows = 2,
// //   autoplay = 8000,
// //   defaultPage = 0,
// //   height = 'clamp(560px, 76cqi, 1180px)',
// //   mobileHeight = 'min(700px, calc(100svh - 120px))',
// //   stackBelow = 720,
// //   ariaLabel = 'Testimonials',
// //   onChange,
// //   className,
// // }) {
// //   const list = testimonials.length ? testimonials : DEFAULT_TESTIMONIALS;
// //   const total = list.length;

// //   const rootRef = React.useRef(null);
// //   const quiltRef = React.useRef(null);
// //   const barRef = React.useRef(null);
// //   const [narrow, setNarrow] = React.useState(false);
// //   const perPage = narrow ? 1 : rows;
// //   const pages = pageCount(total, perPage);

// //   const startPage = wrap(Math.floor(defaultPage), pages);
// //   const [page, setPage] = React.useState(startPage);
// //   const [phase, setPhase] = React.useState('idle');
// //   const [dir, setDir] = React.useState('next');
// //   const [fast, setFast] = React.useState(false);
// //   const [step, setStep] = React.useState(0);
// //   const [userPaused, setUserPaused] = React.useState(false);
// //   const [hovered, setHovered] = React.useState(false);
// //   const [focused, setFocused] = React.useState(false);
// //   const [hidden, setHidden] = React.useState(false);
// //   const [reduced, setReduced] = React.useState(false);
// //   const [announce, setAnnounce] = React.useState(false);

// //   const pageRef = React.useRef(startPage);
// //   const targetRef = React.useRef(startPage);
// //   const phaseRef = React.useRef('idle');
// //   const timers = React.useRef([]);
// //   const perRef = React.useRef(perPage);
// //   const swipe = React.useRef(null);
// //   const elapsed = React.useRef(0);

// //   useIsoLayoutEffect(() => {
// //     const el = rootRef.current;
// //     if (!el) return;
// //     setNarrow(el.clientWidth < stackBelow);
// //     if (typeof ResizeObserver === 'undefined') return;
// //     const ro = new ResizeObserver((entries) => {
// //       const w = entries[0]?.contentRect.width || el.clientWidth;
// //       setNarrow(w < stackBelow);
// //     });
// //     ro.observe(el);
// //     return () => ro.disconnect();
// //   }, [stackBelow]);

// //   React.useEffect(() => {
// //     if (perRef.current === perPage) return;
// //     const next = remapPage(pageRef.current, perRef.current, perPage, total);
// //     perRef.current = perPage;
// //     pageRef.current = targetRef.current = next;
// //     setPage(next);
// //   }, [perPage, total]);

// //   React.useEffect(() => {
// //     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
// //     const sync = () => setReduced(mq.matches);
// //     sync();
// //     mq.addEventListener('change', sync);
// //     const vis = () => setHidden(document.visibilityState === 'hidden');
// //     vis();
// //     document.addEventListener('visibilitychange', vis);
// //     return () => {
// //       mq.removeEventListener('change', sync);
// //       document.removeEventListener('visibilitychange', vis);
// //       timers.current.forEach((id) => window.clearTimeout(id));
// //     };
// //   }, []);

// //   React.useEffect(() => {
// //     itemsOnPage(total, perPage, wrap(page + 1, pages)).forEach((i) => {
// //       const src = list[i]?.photo;
// //       if (src && !LOADED.has(src)) {
// //         const im = new Image();
// //         im.onload = () => LOADED.add(src);
// //         im.src = src;
// //       }
// //     });
// //   }, [page, perPage, pages, total, list]);

// //   const later = (fn, ms) => {
// //     timers.current.push(window.setTimeout(fn, ms));
// //   };

// //   const go = React.useCallback(
// //     (delta, fromUser) => {
// //       if (pages < 2) return;
// //       if (fromUser) setAnnounce(true);
// //       targetRef.current = wrap(targetRef.current + delta, pages);

// //       const commit = () => {
// //         const p = targetRef.current;
// //         pageRef.current = p;
// //         setPage(p);
// //         setStep((s) => s + 1);
// //         onChange?.(p);
// //       };

// //       if (reduced) {
// //         commit();
// //         return;
// //       }
// //       if (phaseRef.current === 'cover' || phaseRef.current === 'arm') return;

// //       const tm = fromUser ? TIMING.user : TIMING.auto;
// //       const stagger = fromUser ? 50 : ROW_STAGGER_MS;
// //       setFast(fromUser);
// //       setDir(delta < 0 ? 'prev' : 'next');
// //       phaseRef.current = 'arm';
// //       setPhase('arm');

// //       // One frame in the start position, so the stacked sweep enters from the side it travels toward.
// //       requestAnimationFrame(() =>
// //         requestAnimationFrame(() => {
// //           phaseRef.current = 'cover';
// //           setPhase('cover');
// //           later(() => {
// //             commit();
// //             phaseRef.current = 'reveal';
// //             setPhase('reveal');
// //             later(
// //               () => {
// //                 if (phaseRef.current === 'reveal') {
// //                   phaseRef.current = 'idle';
// //                   setPhase('idle');
// //                 }
// //               },
// //               tm.reveal + stagger + 120
// //             );
// //           }, tm.cover + stagger);
// //         })
// //       );
// //     },
// //     [pages, reduced, onChange]
// //   );

// //   const playing = autoplay > 0 && pages > 1 && !userPaused && !reduced;
// //   const running = playing && !hidden && !hovered && !focused;

// //   React.useEffect(() => {
// //     elapsed.current = 0;
// //     if (barRef.current) barRef.current.style.transform = 'scaleX(0)';
// //   }, [step]);

// //   React.useEffect(() => {
// //     if (!running) return;
// //     const duration = Math.max(1000, autoplay);
// //     let raf;
// //     let last = performance.now();
// //     const tick = () => {
// //       const now = performance.now();
// //       elapsed.current += now - last;
// //       last = now;
// //       const p = Math.min(1, elapsed.current / duration);
// //       if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
// //       if (p >= 1) {
// //         go(1, false);
// //         return;
// //       }
// //       raf = requestAnimationFrame(tick);
// //     };
// //     raf = requestAnimationFrame(tick);
// //     return () => cancelAnimationFrame(raf);
// //   }, [running, step, go, autoplay]);

// //   const onKey = (e) => {
// //     if (e.key === 'ArrowRight') {
// //       e.preventDefault();
// //       go(1, true);
// //     } else if (e.key === 'ArrowLeft') {
// //       e.preventDefault();
// //       go(-1, true);
// //     }
// //   };

// //   const onPointerDown = (e) => {
// //     if (e.pointerType === 'mouse') return;
// //     swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
// //   };

// //   const onPointerUp = (e) => {
// //     const s = swipe.current;
// //     swipe.current = null;
// //     if (!s || s.id !== e.pointerId) return;
// //     const dx = e.clientX - s.x;
// //     const dy = e.clientY - s.y;
// //     if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1, true);
// //   };

// //   const shown = itemsOnPage(total, perPage, page);
// //   const current = shown.map((i) => list[i]);
// //   const tm = fast ? TIMING.user : TIMING.auto;
// //   const stagger = fast ? 50 : ROW_STAGGER_MS;

// //   const syncSizes = React.useCallback(() => {
// //     const q = quiltRef.current;
// //     if (!q) return;
// //     const figs = Array.from(q.querySelectorAll('[data-quote]')).filter((f) => f.offsetParent !== null && f.dataset.fit);
// //     if (!figs.length) return;
// //     const min = Math.min(...figs.map((f) => Number(f.dataset.fit)));
// //     figs.forEach((f) => f.style.setProperty('--cq-fs', min + 'px'));
// //   }, []);

// //   useIsoLayoutEffect(() => {
// //     syncSizes();
// //   });

// //   const headingId = React.useId();

// //   const hiddenRight = 'inset(-1px -1px -1px 100%)';
// //   const hiddenLeft = 'inset(-1px 100% -1px -1px)';

// //   return (
// //     <section
// //       ref={rootRef}
// //       className={cn('', className)}
// //       aria-roledescription="carousel"
// //       aria-label={heading ? undefined : ariaLabel}
// //       aria-labelledby={heading ? headingId : undefined}
// //       onMouseEnter={() => setHovered(true)}
// //       onMouseLeave={() => setHovered(false)}
// //       onFocus={() => setFocused(true)}
// //       onBlur={() => setFocused(false)}
// //     >
// //       {/* Header band */}
// //       <div className="relative">
// //         <div
// //           className={cn(
// //             'content-container flex flex-wrap justify-between gap-x-10 gap-y-5 py-6 sm:py-8',
// //             narrow ? 'flex-col items-stretch' : 'items-end'
// //           )}
// //         >
// //           {heading ? (
// //             <h2 id={headingId} className="heading-lg max-w-[19ch] text-balance">
// //               {heading}
// //             </h2>
// //           ) : (
// //             <span />
// //           )}

// //           <div className={cn('flex flex-wrap items-center gap-2.5', narrow && 'w-full')}>
// //             {cta ? (
// //               <a
// //                 href={cta.href || '#'}
// //                 onClick={cta.onClick}
// //                 className={cn('btn btn-primary group/cta', narrow ? 'w-full flex-[1_0_100%]' : 'mr-2.5')}
// //               >
// //                 {cta.label}
// //                 <Arrow dir="next" />
// //               </a>
// //             ) : null}

// //             {pages > 1 ? (
// //               <>
// //                 {/* <p
// //                   className={cn(
// //                     'text-sm tracking-wide whitespace-nowrap tabular-nums',
// //                     narrow ? 'mr-auto' : 'mr-2.5 ml-1'
// //                   )}
// //                   aria-hidden="true"
// //                 >
// //                   <b className="font-semibold">{pad2(page + 1)}</b>
// //                   <span className="opacity-70"> / {pad2(pages)}</span>
// //                 </p> */}

// //                 <button
// //                   type="button"
// //                   aria-label="Previous testimonials"
// //                   onClick={() => go(-1, true)}
// //                   className="btn btn-outline hover:text-secondary size-11 border-white/40 p-0 text-white hover:border-white hover:bg-white"
// //                 >
// //                   <Arrow dir="prev" />
// //                 </button>

// //                 {autoplay > 0 && !reduced ? (
// //                   <button
// //                     type="button"
// //                     aria-label={userPaused ? 'Play testimonials' : 'Pause testimonials'}
// //                     aria-pressed={userPaused}
// //                     onClick={() => setUserPaused((v) => !v)}
// //                     className="btn btn-outline hover:text-secondary size-11 border-white/40 p-0 text-white hover:border-white hover:bg-white"
// //                   >
// //                     <PlayPause playing={!userPaused} />
// //                   </button>
// //                 ) : null}

// //                 <button
// //                   type="button"
// //                   aria-label="Next testimonials"
// //                   onClick={() => go(1, true)}
// //                   className="btn btn-outline hover:text-secondary size-11 border-white/40 p-0 text-white hover:border-white hover:bg-white"
// //                 >
// //                   <Arrow dir="next" />
// //                 </button>
// //               </>
// //             ) : null}
// //           </div>
// //         </div>

// //         {playing ? (
// //           <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-white/20" aria-hidden="true">
// //             <div ref={barRef} className="absolute inset-0 origin-left bg-white" style={{ transform: 'scaleX(0)' }} />
// //           </div>
// //         ) : null}
// //       </div>

// //       {/* Quilt */}
// //       <div
// //         ref={quiltRef}
// //         role="group"
// //         tabIndex={0}
// //         aria-label={`Testimonials ${page + 1} of ${pages}. Use the arrow keys to move.`}
// //         onKeyDown={onKey}
// //         onPointerDown={onPointerDown}
// //         onPointerUp={onPointerUp}
// //         onPointerCancel={() => (swipe.current = null)}
// //         className="relative grid touch-pan-y outline-none after:pointer-events-none after:absolute after:inset-0 after:z-10 focus-visible:after:ring-4 focus-visible:after:ring-white focus-visible:after:ring-inset"
// //         style={{
// //           height: narrow ? mobileHeight : height,
// //           gridTemplateRows: `repeat(${perPage}, minmax(0, 1fr))`,
// //         }}
// //       >
// //         {current.map((t, row) => {
// //           const side = fieldSide(page, row);
// //           const photoAt = side === 'start' ? 'end' : 'start';
// //           const tone = fieldTone(page, row, perPage);
// //           const delay = row * stagger;
// //           const key = `${page}:${shown[row]}`;

// //           const covering = phase === 'cover';
// //           const clipTransition = covering
// //             ? `clip-path ${tm.cover}ms ${SWEEP_EASE}, background-color 300ms ease`
// //             : phase === 'reveal'
// //               ? `clip-path ${tm.reveal}ms ${OUT_EASE}, background-color 300ms ease`
// //               : 'background-color 300ms ease';

// //           // The colour field: half of the row at rest, the whole row while covering.
// //           const restClip = narrow
// //             ? side === 'start'
// //               ? 'inset(-1px -1px 50% -1px)'
// //               : 'inset(50% -1px -1px -1px)'
// //             : side === 'start'
// //               ? 'inset(-1px 50% -1px -1px)'
// //               : 'inset(-1px -1px -1px 50%)';

// //           const fieldStyle = narrow
// //             ? { clipPath: restClip, transition: 'background-color 300ms ease' }
// //             : {
// //                 clipPath: covering ? 'inset(-1px)' : restClip,
// //                 transition: clipTransition,
// //                 transitionDelay: `${delay}ms`,
// //               };

// //           // Stacked layout only: a sideways sweep carries the change.
// //           const enter = dir === 'prev' ? hiddenLeft : hiddenRight;
// //           const exit = dir === 'prev' ? hiddenRight : hiddenLeft;
// //           const sweepStyle = {
// //             clipPath: covering ? 'inset(-1px)' : phase === 'reveal' ? exit : enter,
// //             transition: phase === 'cover' || phase === 'reveal' ? clipTransition : 'none',
// //           };

// //           return (
// //             <div
// //               key={row}
// //               role="group"
// //               aria-roledescription="slide"
// //               aria-label={`${shown[row] + 1} of ${total}`}
// //               className={cn('relative isolate overflow-hidden', TONE[tone])}
// //             >
// //               <div className={half(photoAt, narrow)}>
// //                 <div className="absolute inset-0 overflow-hidden">
// //                   <Portrait
// //                     key={key}
// //                     t={t}
// //                     settle={step > 0 && !reduced}
// //                     eager={step === 0}
// //                     narrow={narrow}
// //                     revealMs={tm.reveal}
// //                   />
// //                 </div>
// //               </div>

// //               <div aria-hidden="true" className={cn('absolute inset-0 z-1', TONE[tone])} style={fieldStyle} />
// //               {narrow ? (
// //                 <div aria-hidden="true" className={cn('absolute inset-0 z-1', TONE[tone])} style={sweepStyle} />
// //               ) : null}

// //               <QuoteTile
// //                 t={t}
// //                 side={side}
// //                 narrow={narrow}
// //                 animate={step > 0 && !reduced}
// //                 delay={delay}
// //                 lead={tm.lead}
// //                 rise={tm.rise}
// //                 phase={phase}
// //                 coverMs={tm.cover}
// //                 contentKey={key}
// //                 onFitted={syncSizes}
// //               />
// //             </div>
// //           );
// //         })}
// //       </div>

// //       <div className="sr-only" aria-live={announce && !running ? 'polite' : 'off'} aria-atomic="true">
// //         {current.map((t) => `${t.name}: ${t.quote}`).join(' ')}
// //       </div>
// //     </section>
// //   );
// // }

// // export function CheckerQuiltTestimonialsDemo() {
// //   return <CheckerQuiltTestimonials cta={{ label: 'Book an assessment', href: '#book' }} />;
// // }
// import * as React from 'react';
// import { motion } from 'motion/react';
// import { cn } from '../../lib/utils';

// /* ---------- Small helpers ---------- */
// const wrap = (i, n) => (n ? ((i % n) + n) % n : 0);
// const pageCount = (total, perPage) => Math.max(1, Math.ceil(total / Math.max(1, perPage)));

// /** Testimonial indices on a page. A short last page borrows from the start, so no tile is empty. */
// function itemsOnPage(total, perPage, page) {
//   const out = [];
//   if (!total) return out;
//   for (let r = 0; r < perPage; r++) out.push(wrap(page * perPage + r, total));
//   return out;
// }

// /** Which half of a card the colour field holds. Alternates by row, column, and page. */
// const fieldSide = (page, row, col = 0) => ((page + row + col) % 2 === 0 ? 'start' : 'end');

// /** Which tone a card uses. Multi-card grids alternate like a checkerboard; single card alternates per page. */
// function fieldTone(page, row, col, perPage) {
//   if (perPage > 1) return (row + col) % 2 === 0 ? 'a' : 'b';
//   return page % 2 === 0 ? 'a' : 'b';
// }

// /** Keep the first visible testimonial on screen when the card count changes. */
// const remapPage = (page, fromPer, toPer, total) =>
//   wrap(Math.floor((page * fromPer) / Math.max(1, toPer)), pageCount(total, toPer));

// /** Starting type size by quote length; the tile then fits it to its own height. */
// function quoteSize(quote) {
//   const n = quote.length;
//   return n <= 120 ? 'l' : n <= 200 ? 'm' : 's';
// }

// /** Largest integer in [lo, hi] for which fits() holds (binary search). */
// function fitSize(lo, hi, fits) {
//   let a = Math.ceil(lo);
//   let b = Math.floor(hi);
//   if (b <= a) return a;
//   if (fits(b)) return b;
//   while (b - a > 1) {
//     const mid = (a + b) >> 1;
//     if (fits(mid)) a = mid;
//     else b = mid;
//   }
//   return a;
// }

// /** Width-based srcset for images.unsplash.com URLs; empty for any other host. */
// function unsplashSrcSet(url) {
//   if (!/^https:\/\/images\.unsplash\.com\//.test(url)) return '';
//   const base = url.replace(/([?&])w=\d+&?/, '$1').replace(/[?&]$/, '');
//   const sep = base.includes('?') ? '&' : '?';
//   return [600, 1200, 1800].map((w) => `${base}${sep}w=${w} ${w}w`).join(', ');
// }

// function initials(name) {
//   const parts = name.trim().split(/\s+/).filter(Boolean);
//   if (!parts.length) return '';
//   const first = parts[0][0] || '';
//   const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
//   return (first + last).toUpperCase();
// }

// /* ---------- Icons ---------- */
// function Arrow({ dir }) {
//   return (
//     <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
//       <path
//         d={dir === 'next' ? 'M3 9h11M10 4.5 14.5 9 10 13.5' : 'M15 9H4M8 4.5 3.5 9 8 13.5'}
//         stroke="currentColor"
//         strokeWidth="1.6"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// function PlayPause({ playing }) {
//   return playing ? (
//     <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
//       <rect x="3" y="2.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
//       <rect x="8.4" y="2.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
//     </svg>
//   ) : (
//     <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
//       <path d="M4 2.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5Z" fill="currentColor" />
//     </svg>
//   );
// }

// /* ---------- Data ---------- */
// const U = 'https://images.unsplash.com/';
// const Q = '?auto=format&fit=crop&w=1200&q=80';

// const DEFAULT_TESTIMONIALS = [
//   {
//     quote:
//       'I came in limping and sure I would have to give up running. They traced it to my hips, not my knee, and I ran my first 10k in April.',
//     name: 'Ellie Marsh',
//     context: "Runner's knee, six sessions",
//     photo: U + 'photo-1438761681033-6461ffad8d80' + Q,
//     alt: 'Ellie, a woman with shoulder-length auburn hair, outdoors by a lake',
//     focus: '50% 30%',
//   },
//   {
//     quote:
//       'I assumed a stiff shoulder was just part of getting older. Three months on I can reach the top shelf and lift my granddaughter again.',
//     name: 'Graham Whitlock',
//     context: 'Frozen shoulder, after a fall',
//     photo: U + 'photo-1472099645785-5658abf4ff4e' + Q,
//     alt: 'Graham, a grey-haired man with glasses and a green polo shirt',
//     focus: '50% 45%',
//   },
//   {
//     quote:
//       'Twelve minutes of exercises before work, and the ache I had lived with for two years is gone. No gadgets, no upsell, just a plan I could keep.',
//     name: 'Priya Nair',
//     context: 'Desk-job back pain',
//     photo: U + 'photo-1494790108377-be9c29b29330' + Q,
//     alt: 'Priya, a laughing woman with long dark hair in a red sweater',
//     focus: '50% 18%',
//   },
//   {
//     quote: 'Back on the pitch in five weeks, and they taught me the warm-up that has kept the ankle quiet all season.',
//     name: 'Daniel Osei',
//     context: 'Ankle sprain, Sunday league',
//     photo: U + 'photo-1507003211169-0a1dd7228f2d' + Q,
//     alt: 'Daniel, a smiling man with short dark hair in a white T-shirt',
//     focus: '50% 18%',
//   },
//   {
//     quote:
//       'The first appointment where someone actually listened. A calm room, a clear plan, and an email the next morning to check how I was doing.',
//     name: 'Hannah Cole',
//     context: 'Pelvic pain in pregnancy',
//     photo: U + 'photo-1544005313-94ddf0286df2' + Q,
//     alt: 'Hannah, a woman with long dark hair looking at the camera',
//     focus: '50% 30%',
//   },
//   {
//     quote:
//       'Six weeks after my hip replacement I walked the whole coast path to the harbour. My surgeon asked who my physio was.',
//     name: 'Marcus Bell',
//     context: 'Hip replacement recovery',
//     photo: U + 'photo-1500648767791-00dcc994a43e' + Q,
//     alt: 'Marcus, a man with a short beard smiling in daylight',
//     focus: '50% 30%',
//   },
// ];

// const ROW_STAGGER_MS = 70;
// const TIMING = {
//   auto: { cover: 420, reveal: 680, rise: 560, lead: 30 },
//   user: { cover: 300, reveal: 500, rise: 420, lead: 0 },
// };

// const EASE = [0.23, 1, 0.32, 1];
// const SWEEP_EASE = 'cubic-bezier(0.77, 0, 0.175, 1)';
// const OUT_EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

// const TONE = {
//   a: 'bg-primary text-white',
//   b: 'bg-accent text-foreground',
// };

// const LOADED = new Set();

// const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

// /** Geometry of a half-tile: left/right on wide containers, top/bottom when stacked. */
// const half = (at, narrow) =>
//   narrow
//     ? cn('absolute inset-x-0 h-1/2', at === 'start' ? 'top-0' : 'bottom-0')
//     : cn('absolute inset-y-0 w-1/2', at === 'start' ? 'left-0' : 'right-0');

// /* ---------- Rise-in wrapper ---------- */
// function Rise({ as = 'div', animate, delay, duration, className, style, children }) {
//   const Comp = motion[as];
//   return (
//     <Comp
//       className={className}
//       style={style}
//       initial={animate ? { opacity: 0, y: 12 } : false}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: duration / 1000, ease: EASE, delay: delay / 1000 }}
//     >
//       {children}
//     </Comp>
//   );
// }

// /* ---------- Portrait ---------- */
// function Portrait({ t, settle, eager, narrow, revealMs }) {
//   const cached = !!t.photo && LOADED.has(t.photo);
//   const [loaded, setLoaded] = React.useState(cached);
//   const [failed, setFailed] = React.useState(false);
//   const imgRef = React.useRef(null);

//   useIsoLayoutEffect(() => {
//     const el = imgRef.current;
//     if (el && el.complete && el.naturalWidth > 0) {
//       if (t.photo) LOADED.add(t.photo);
//       setLoaded(true);
//     }
//   }, [t.photo]);

//   const showFallback = !t.photo || failed;

//   return (
//     <motion.div
//       className="absolute inset-0"
//       initial={settle ? { scale: 1.08 } : false}
//       animate={{ scale: 1 }}
//       transition={{ duration: (revealMs * 1.9) / 1000, ease: EASE }}
//     >
//       <div
//         className="bg-muted text-foreground absolute inset-0 grid place-items-center"
//         aria-hidden={t.stat ? undefined : true}
//       >
//         {showFallback &&
//           (t.logo ? (
//             <img
//               className="h-[34%] w-[46%] object-contain"
//               src={t.logo}
//               alt=""
//               width={320}
//               height={160}
//               draggable={false}
//             />
//           ) : t.stat ? (
//             <p className="grid justify-items-center gap-1.5 p-4 text-center">
//               <b className="heading-xl">{t.stat.value}</b>
//               <span className="text-body max-w-[22ch]">{t.stat.label}</span>
//             </p>
//           ) : (
//             <span
//               className="font-semibold tracking-tighter italic opacity-90 select-none"
//               style={{ fontSize: narrow ? 'clamp(48px, 18cqi, 96px)' : 'clamp(40px, 6cqi, 88px)', lineHeight: 1 }}
//             >
//               {initials(t.name)}
//             </span>
//           ))}
//       </div>

//       {t.photo && !failed ? (
//         <img
//           ref={imgRef}
//           src={t.photo}
//           srcSet={unsplashSrcSet(t.photo) || undefined}
//           sizes="(max-width: 720px) 100vw, 25vw"
//           alt={t.alt || 'Portrait of ' + t.name}
//           width={1200}
//           height={1200}
//           decoding="async"
//           loading={eager ? 'eager' : 'lazy'}
//           draggable={false}
//           onLoad={() => {
//             LOADED.add(t.photo);
//             setLoaded(true);
//           }}
//           onError={() => setFailed(true)}
//           className={cn(
//             'absolute inset-0 size-full max-w-none object-cover transition-opacity duration-300 motion-reduce:transition-none',
//             loaded ? 'opacity-100' : 'opacity-0',
//             cached && 'transition-none'
//           )}
//           style={{ objectPosition: t.focus || '50% 35%' }}
//         />
//       ) : null}
//     </motion.div>
//   );
// }

// /* ---------- Quote tile (type is fitted to the compact card height) ---------- */
// function QuoteTile({ t, side, narrow, animate, delay, lead, rise, phase, coverMs, onFitted, contentKey }) {
//   const figRef = React.useRef(null);
//   const wordsRef = React.useRef(null);
//   const size = quoteSize(t.quote);

//   const fit = React.useCallback(() => {
//     const fig = figRef.current;
//     const words = wordsRef.current;
//     if (!fig || !words) return;
//     const cs = getComputedStyle(fig);
//     const availH = fig.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
//     const availW = fig.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
//     if (availH <= 0 || availW <= 0) return;

//     const cap = narrow ? { l: 22, m: 19, s: 17 }[size] : { l: 20, m: 18, s: 16 }[size];
//     const hi = Math.min(cap, availW / (narrow ? 12 : 13));
//     const set = (n) => fig.style.setProperty('--cq-fs', n + 'px');

//     const best = fitSize(11, hi, (n) => {
//       set(n);
//       return words.offsetHeight <= availH;
//     });
//     set(best);
//     fig.dataset.fit = String(best);
//     onFitted();
//   }, [narrow, size, onFitted]);

//   useIsoLayoutEffect(() => {
//     fit();
//   }, [fit, t.quote, t.name, t.context]);

//   React.useEffect(() => {
//     const fig = figRef.current;
//     if (!fig || typeof ResizeObserver === 'undefined') return;
//     const ro = new ResizeObserver(() => fit());
//     ro.observe(fig);
//     return () => ro.disconnect();
//   }, [fit]);

//   const covering = phase === 'cover';

//   return (
//     <div
//       ref={figRef}
//       data-quote=""
//       className={cn(half(side, narrow), 'z-2 flex flex-col justify-center')}
//       style={
//         narrow
//           ? { padding: 16, alignItems: 'stretch' }
//           : {
//               padding: 'clamp(14px, 2cqi, 24px)',
//               paddingLeft: 'max(clamp(16px, 2cqi, 24px), calc(var(--cq-fs, 16px) * 1.2 + 10px))',
//             }
//       }
//     >
//       <div
//         ref={wordsRef}
//         className="relative max-w-full"
//         style={{
//           opacity: covering ? 0 : 1,
//           transform: covering ? 'translateY(-6px)' : 'none',
//           transition: 'opacity 160ms ease, transform 160ms ease',
//           transitionDelay: covering ? `${coverMs - 130 + delay}ms` : '0ms',
//         }}
//       >
//         <div key={contentKey} className="relative">
//           <Rise
//             as="span"
//             animate={animate}
//             delay={delay + lead}
//             duration={rise}
//             className={cn(
//               'pointer-events-none opacity-30 select-none',
//               narrow ? 'block' : 'absolute top-[-0.06em] left-[-0.55em]'
//             )}
//             style={{
//               fontSize: 'calc(var(--cq-fs, 16px) * 1.85)',
//               lineHeight: 0.8,
//               ...(narrow ? { height: '0.4em', marginBottom: '0.1em' } : {}),
//             }}
//           >
//             {'\u201C'}
//           </Rise>

//           <blockquote className="m-0">
//             <Rise
//               as="p"
//               animate={animate}
//               delay={delay + lead + 40}
//               duration={rise}
//               className="tracking-tight text-pretty"
//               style={{
//                 fontSize: 'var(--cq-fs, 16px)',
//                 lineHeight: 1.28,
//               }}
//             >
//               {t.quote}
//             </Rise>
//           </blockquote>

//           <Rise
//             as="div"
//             animate={animate}
//             delay={delay + lead + 120}
//             duration={rise}
//             className="text-xs leading-snug"
//             style={{ marginTop: 'clamp(8px, calc(var(--cq-fs, 16px) * 0.55), 14px)' }}
//           >
//             <span className="block font-semibold">{t.name}</span>
//             {t.context ? <span className="block opacity-80">{t.context}</span> : null}
//           </Rise>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ---------- Main component ---------- */
// export default function CheckerQuiltTestimonials({
//   testimonials = DEFAULT_TESTIMONIALS,
//   heading = 'Back on their feet, in their own words.',
//   cta,
//   rows = 2,
//   columns = 2,
//   autoplay = 8000,
//   defaultPage = 0,
//   height = 'clamp(380px, 54svh, 500px)',
//   mobileHeight = 'min(420px, calc(100svh - 140px))',
//   stackBelow = 720,
//   ariaLabel = 'Testimonials',
//   onChange,
//   className,
// }) {
//   const list = testimonials.length ? testimonials : DEFAULT_TESTIMONIALS;
//   const total = list.length;

//   const rootRef = React.useRef(null);
//   const quiltRef = React.useRef(null);
//   const barRef = React.useRef(null);
//   const [narrow, setNarrow] = React.useState(false);

//   const activeCols = narrow ? 1 : Math.max(1, columns);
//   const activeRows = narrow ? 1 : Math.max(1, rows);
//   const perPage = activeCols * activeRows;
//   const pages = pageCount(total, perPage);

//   const startPage = wrap(Math.floor(defaultPage), pages);
//   const [page, setPage] = React.useState(startPage);
//   const [phase, setPhase] = React.useState('idle');
//   const [dir, setDir] = React.useState('next');
//   const [fast, setFast] = React.useState(false);
//   const [step, setStep] = React.useState(0);
//   const [userPaused, setUserPaused] = React.useState(false);
//   const [hovered, setHovered] = React.useState(false);
//   const [focused, setFocused] = React.useState(false);
//   const [hidden, setHidden] = React.useState(false);
//   const [reduced, setReduced] = React.useState(false);
//   const [announce, setAnnounce] = React.useState(false);

//   const pageRef = React.useRef(startPage);
//   const targetRef = React.useRef(startPage);
//   const phaseRef = React.useRef('idle');
//   const timers = React.useRef([]);
//   const perRef = React.useRef(perPage);
//   const swipe = React.useRef(null);
//   const elapsed = React.useRef(0);

//   useIsoLayoutEffect(() => {
//     const el = rootRef.current;
//     if (!el) return;
//     setNarrow(el.clientWidth < stackBelow);
//     if (typeof ResizeObserver === 'undefined') return;
//     const ro = new ResizeObserver((entries) => {
//       const w = entries[0]?.contentRect.width || el.clientWidth;
//       setNarrow(w < stackBelow);
//     });
//     ro.observe(el);
//     return () => ro.disconnect();
//   }, [stackBelow]);

//   React.useEffect(() => {
//     if (perRef.current === perPage) return;
//     const next = remapPage(pageRef.current, perRef.current, perPage, total);
//     perRef.current = perPage;
//     pageRef.current = targetRef.current = next;
//     setPage(next);
//   }, [perPage, total]);

//   React.useEffect(() => {
//     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
//     const sync = () => setReduced(mq.matches);
//     sync();
//     mq.addEventListener('change', sync);
//     const vis = () => setHidden(document.visibilityState === 'hidden');
//     vis();
//     document.addEventListener('visibilitychange', vis);
//     return () => {
//       mq.removeEventListener('change', sync);
//       document.removeEventListener('visibilitychange', vis);
//       timers.current.forEach((id) => window.clearTimeout(id));
//     };
//   }, []);

//   React.useEffect(() => {
//     itemsOnPage(total, perPage, wrap(page + 1, pages)).forEach((i) => {
//       const src = list[i]?.photo;
//       if (src && !LOADED.has(src)) {
//         const im = new Image();
//         im.onload = () => LOADED.add(src);
//         im.src = src;
//       }
//     });
//   }, [page, perPage, pages, total, list]);

//   const later = (fn, ms) => {
//     timers.current.push(window.setTimeout(fn, ms));
//   };

//   const go = React.useCallback(
//     (delta, fromUser) => {
//       if (pages < 2) return;
//       if (fromUser) setAnnounce(true);
//       targetRef.current = wrap(targetRef.current + delta, pages);

//       const commit = () => {
//         const p = targetRef.current;
//         pageRef.current = p;
//         setPage(p);
//         setStep((s) => s + 1);
//         onChange?.(p);
//       };

//       if (reduced) {
//         commit();
//         return;
//       }
//       if (phaseRef.current === 'cover' || phaseRef.current === 'arm') return;

//       const tm = fromUser ? TIMING.user : TIMING.auto;
//       const stagger = fromUser ? 40 : ROW_STAGGER_MS;
//       setFast(fromUser);
//       setDir(delta < 0 ? 'prev' : 'next');
//       phaseRef.current = 'arm';
//       setPhase('arm');

//       requestAnimationFrame(() =>
//         requestAnimationFrame(() => {
//           phaseRef.current = 'cover';
//           setPhase('cover');
//           later(() => {
//             commit();
//             phaseRef.current = 'reveal';
//             setPhase('reveal');
//             later(
//               () => {
//                 if (phaseRef.current === 'reveal') {
//                   phaseRef.current = 'idle';
//                   setPhase('idle');
//                 }
//               },
//               tm.reveal + stagger + 120
//             );
//           }, tm.cover + stagger);
//         })
//       );
//     },
//     [pages, reduced, onChange]
//   );

//   const playing = autoplay > 0 && pages > 1 && !userPaused && !reduced;
//   const running = playing && !hidden && !hovered && !focused;

//   React.useEffect(() => {
//     elapsed.current = 0;
//     if (barRef.current) barRef.current.style.transform = 'scaleX(0)';
//   }, [step]);

//   React.useEffect(() => {
//     if (!running) return;
//     const duration = Math.max(1000, autoplay);
//     let raf;
//     let last = performance.now();
//     const tick = () => {
//       const now = performance.now();
//       elapsed.current += now - last;
//       last = now;
//       const p = Math.min(1, elapsed.current / duration);
//       if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
//       if (p >= 1) {
//         go(1, false);
//         return;
//       }
//       raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [running, step, go, autoplay]);

//   const onKey = (e) => {
//     if (e.key === 'ArrowRight') {
//       e.preventDefault();
//       go(1, true);
//     } else if (e.key === 'ArrowLeft') {
//       e.preventDefault();
//       go(-1, true);
//     }
//   };

//   const onPointerDown = (e) => {
//     if (e.pointerType === 'mouse') return;
//     swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
//   };

//   const onPointerUp = (e) => {
//     const s = swipe.current;
//     swipe.current = null;
//     if (!s || s.id !== e.pointerId) return;
//     const dx = e.clientX - s.x;
//     const dy = e.clientY - s.y;
//     if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1, true);
//   };

//   const shown = itemsOnPage(total, perPage, page);
//   const current = shown.map((i) => list[i]);
//   const tm = fast ? TIMING.user : TIMING.auto;
//   const stagger = fast ? 40 : ROW_STAGGER_MS;

//   const syncSizes = React.useCallback(() => {
//     const q = quiltRef.current;
//     if (!q) return;
//     const figs = Array.from(q.querySelectorAll('[data-quote]')).filter((f) => f.offsetParent !== null && f.dataset.fit);
//     if (!figs.length) return;
//     const min = Math.min(...figs.map((f) => Number(f.dataset.fit)));
//     figs.forEach((f) => f.style.setProperty('--cq-fs', min + 'px'));
//   }, []);

//   useIsoLayoutEffect(() => {
//     syncSizes();
//   });

//   const headingId = React.useId();

//   const hiddenRight = 'inset(-1px -1px -1px 100%)';
//   const hiddenLeft = 'inset(-1px 100% -1px -1px)';

//   return (
//     <section
//       ref={rootRef}
//       className={cn('py-6 sm:py-8', className)}
//       aria-roledescription="carousel"
//       aria-label={heading ? undefined : ariaLabel}
//       aria-labelledby={heading ? headingId : undefined}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       onFocus={() => setFocused(true)}
//       onBlur={() => setFocused(false)}
//     >
//       {/* Header band */}
//       <div className="relative mb-4">
//         <div
//           className={cn(
//             'content-container flex flex-wrap justify-between gap-x-8 gap-y-4 py-3',
//             narrow ? 'flex-col items-stretch' : 'items-end'
//           )}
//         >
//           {heading ? (
//             <h2 id={headingId} className="heading-lg max-w-[22ch] text-balance">
//               {heading}
//             </h2>
//           ) : (
//             <span />
//           )}

//           <div className={cn('flex flex-wrap items-center gap-2', narrow && 'w-full')}>
//             {cta ? (
//               <a
//                 href={cta.href || '#'}
//                 onClick={cta.onClick}
//                 className={cn('btn btn-primary group/cta', narrow ? 'w-full flex-[1_0_100%]' : 'mr-2')}
//               >
//                 {cta.label}
//                 <Arrow dir="next" />
//               </a>
//             ) : null}

//             {pages > 1 ? (
//               <>
//                 <button
//                   type="button"
//                   aria-label="Previous testimonials"
//                   onClick={() => go(-1, true)}
//                   className="btn btn-outline hover:text-secondary size-10 border-white/40 p-0 text-white hover:border-white hover:bg-white"
//                 >
//                   <Arrow dir="prev" />
//                 </button>

//                 {autoplay > 0 && !reduced ? (
//                   <button
//                     type="button"
//                     aria-label={userPaused ? 'Play testimonials' : 'Pause testimonials'}
//                     aria-pressed={userPaused}
//                     onClick={() => setUserPaused((v) => !v)}
//                     className="btn btn-outline hover:text-secondary size-10 border-white/40 p-0 text-white hover:border-white hover:bg-white"
//                   >
//                     <PlayPause playing={!userPaused} />
//                   </button>
//                 ) : null}

//                 <button
//                   type="button"
//                   aria-label="Next testimonials"
//                   onClick={() => go(1, true)}
//                   className="btn btn-outline hover:text-secondary size-10 border-white/40 p-0 text-white hover:border-white hover:bg-white"
//                 >
//                   <Arrow dir="next" />
//                 </button>
//               </>
//             ) : null}
//           </div>
//         </div>

//         {playing ? (
//           <div className="content-container relative h-0.5 overflow-hidden bg-white/20" aria-hidden="true">
//             <div ref={barRef} className="absolute inset-0 origin-left bg-white" style={{ transform: 'scaleX(0)' }} />
//           </div>
//         ) : null}
//       </div>

//       {/* Small Cards Grid */}
//       <div className="content-container">
//         <div
//           ref={quiltRef}
//           role="group"
//           tabIndex={0}
//           aria-label={`Testimonials ${page + 1} of ${pages}. Use the arrow keys to move.`}
//           onKeyDown={onKey}
//           onPointerDown={onPointerDown}
//           onPointerUp={onPointerUp}
//           onPointerCancel={() => (swipe.current = null)}
//           className="relative grid touch-pan-y gap-3 outline-none after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:after:ring-4 focus-visible:after:ring-white focus-visible:after:ring-inset"
//           style={{
//             height: narrow ? mobileHeight : height,
//             gridTemplateColumns: `repeat(${activeCols}, minmax(0, 1fr))`,
//             gridTemplateRows: `repeat(${activeRows}, minmax(0, 1fr))`,
//           }}
//         >
//           {current.map((t, idx) => {
//             const row = Math.floor(idx / activeCols);
//             const col = idx % activeCols;
//             const side = fieldSide(page, row, col);
//             const photoAt = side === 'start' ? 'end' : 'start';
//             const tone = fieldTone(page, row, col, perPage);
//             const delay = row * stagger;
//             const key = `${page}:${shown[idx]}`;

//             const covering = phase === 'cover';
//             const clipTransition = covering
//               ? `clip-path ${tm.cover}ms ${SWEEP_EASE}, background-color 300ms ease`
//               : phase === 'reveal'
//                 ? `clip-path ${tm.reveal}ms ${OUT_EASE}, background-color 300ms ease`
//                 : 'background-color 300ms ease';

//             const restClip = narrow
//               ? side === 'start'
//                 ? 'inset(-1px -1px 50% -1px)'
//                 : 'inset(50% -1px -1px -1px)'
//               : side === 'start'
//                 ? 'inset(-1px 50% -1px -1px)'
//                 : 'inset(-1px -1px -1px 50%)';

//             const fieldStyle = narrow
//               ? { clipPath: restClip, transition: 'background-color 300ms ease' }
//               : {
//                   clipPath: covering ? 'inset(-1px)' : restClip,
//                   transition: clipTransition,
//                   transitionDelay: `${delay}ms`,
//                 };

//             const enter = dir === 'prev' ? hiddenLeft : hiddenRight;
//             const exit = dir === 'prev' ? hiddenRight : hiddenLeft;
//             const sweepStyle = {
//               clipPath: covering ? 'inset(-1px)' : phase === 'reveal' ? exit : enter,
//               transition: phase === 'cover' || phase === 'reveal' ? clipTransition : 'none',
//             };

//             return (
//               <div
//                 key={idx}
//                 role="group"
//                 aria-roledescription="slide"
//                 aria-label={`${shown[idx] + 1} of ${total}`}
//                 className={cn('relative isolate overflow-hidden rounded-xl', TONE[tone])}
//               >
//                 <div className={half(photoAt, narrow)}>
//                   <div className="absolute inset-0 overflow-hidden">
//                     <Portrait
//                       key={key}
//                       t={t}
//                       settle={step > 0 && !reduced}
//                       eager={step === 0}
//                       narrow={narrow}
//                       revealMs={tm.reveal}
//                     />
//                   </div>
//                 </div>

//                 <div aria-hidden="true" className={cn('absolute inset-0 z-1', TONE[tone])} style={fieldStyle} />
//                 {narrow ? (
//                   <div aria-hidden="true" className={cn('absolute inset-0 z-1', TONE[tone])} style={sweepStyle} />
//                 ) : null}

//                 <QuoteTile
//                   t={t}
//                   side={side}
//                   narrow={narrow}
//                   animate={step > 0 && !reduced}
//                   delay={delay}
//                   lead={tm.lead}
//                   rise={tm.rise}
//                   phase={phase}
//                   coverMs={tm.cover}
//                   contentKey={key}
//                   onFitted={syncSizes}
//                 />
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <div className="sr-only" aria-live={announce && !running ? 'polite' : 'off'} aria-atomic="true">
//         {current.map((t) => `${t.name}: ${t.quote}`).join(' ')}
//       </div>
//     </section>
//   );
// }

// export function CheckerQuiltTestimonialsDemo() {
//   return <CheckerQuiltTestimonials cta={{ label: 'Book an assessment', href: '#book' }} />;
// }
import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

/* ---------- Small helpers ---------- */
const wrap = (i, n) => (n ? ((i % n) + n) % n : 0);
const pad2 = (n) => (n < 10 ? '0' + n : String(n));
const pageCount = (total, perPage) => Math.max(1, Math.ceil(total / Math.max(1, perPage)));

/** Testimonial indices on a page. A short last page borrows from the start, so no tile is empty. */
function itemsOnPage(total, perPage, page) {
  const out = [];
  if (!total) return out;
  for (let r = 0; r < perPage; r++) out.push(wrap(page * perPage + r, total));
  return out;
}

/** Which half of a card the colour field holds. Alternates by row, column, and page. */
const fieldSide = (page, row, col = 0) => ((page + row + col) % 2 === 0 ? 'start' : 'end');

/** Which tone a card uses. Multi-card views alternate tones; single card alternates per page. */
function fieldTone(page, row, col, perPage) {
  if (perPage > 1) return (row + col) % 2 === 0 ? 'a' : 'b';
  return page % 2 === 0 ? 'a' : 'b';
}

/** Keep the first visible testimonial on screen when the card count changes. */
const remapPage = (page, fromPer, toPer, total) =>
  wrap(Math.floor((page * fromPer) / Math.max(1, toPer)), pageCount(total, toPer));

/** Starting type size by quote length; the tile then fits it to its own height. */
function quoteSize(quote) {
  const n = quote.length;
  return n <= 120 ? 'l' : n <= 200 ? 'm' : 's';
}

/** Largest integer in [lo, hi] for which fits() holds (binary search). */
function fitSize(lo, hi, fits) {
  let a = Math.ceil(lo);
  let b = Math.floor(hi);
  if (b <= a) return a;
  if (fits(b)) return b;
  while (b - a > 1) {
    const mid = (a + b) >> 1;
    if (fits(mid)) a = mid;
    else b = mid;
  }
  return a;
}

/** Width-based srcset for images.unsplash.com URLs; empty for any other host. */
function unsplashSrcSet(url) {
  if (!/^https:\/\/images\.unsplash\.com\//.test(url)) return '';
  const base = url.replace(/([?&])w=\d+&?/, '$1').replace(/[?&]$/, '');
  const sep = base.includes('?') ? '&' : '?';
  return [600, 1200, 1800].map((w) => `${base}${sep}w=${w} ${w}w`).join(', ');
}

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  const first = parts[0][0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
  return (first + last).toUpperCase();
}

/* ---------- Icons ---------- */
function Arrow({ dir }) {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d={dir === 'next' ? 'M3 9h11M10 4.5 14.5 9 10 13.5' : 'M15 9H4M8 4.5 3.5 9 8 13.5'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayPause({ playing }) {
  return playing ? (
    <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="3" y="2.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
      <rect x="8.4" y="2.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
    </svg>
  ) : (
    <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M4 2.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5Z" fill="currentColor" />
    </svg>
  );
}

/* ---------- Data ---------- */
const U = 'https://images.unsplash.com/';
const Q = '?auto=format&fit=crop&w=1200&q=80';

const DEFAULT_TESTIMONIALS = [
  {
    quote:
      'I came in limping and sure I would have to give up running. They traced it to my hips, not my knee, and I ran my first 10k in April.',
    name: 'Ellie Marsh',
    context: "Runner's knee, six sessions",
    photo: U + 'photo-1438761681033-6461ffad8d80' + Q,
    alt: 'Ellie, a woman with shoulder-length auburn hair, outdoors by a lake',
    focus: '50% 30%',
  },
  {
    quote:
      'I assumed a stiff shoulder was just part of getting older. Three months on I can reach the top shelf and lift my granddaughter again.',
    name: 'Graham Whitlock',
    context: 'Frozen shoulder, after a fall',
    photo: U + 'photo-1472099645785-5658abf4ff4e' + Q,
    alt: 'Graham, a grey-haired man with glasses and a green polo shirt',
    focus: '50% 45%',
  },
  {
    quote:
      'Twelve minutes of exercises before work, and the ache I had lived with for two years is gone. No gadgets, no upsell, just a plan I could keep.',
    name: 'Priya Nair',
    context: 'Desk-job back pain',
    photo: U + 'photo-1494790108377-be9c29b29330' + Q,
    alt: 'Priya, a laughing woman with long dark hair in a red sweater',
    focus: '50% 18%',
  },
  {
    quote: 'Back on the pitch in five weeks, and they taught me the warm-up that has kept the ankle quiet all season.',
    name: 'Daniel Osei',
    context: 'Ankle sprain, Sunday league',
    photo: U + 'photo-1507003211169-0a1dd7228f2d' + Q,
    alt: 'Daniel, a smiling man with short dark hair in a white T-shirt',
    focus: '50% 18%',
  },
  {
    quote:
      'The first appointment where someone actually listened. A calm room, a clear plan, and an email the next morning to check how I was doing.',
    name: 'Hannah Cole',
    context: 'Pelvic pain in pregnancy',
    photo: U + 'photo-1544005313-94ddf0286df2' + Q,
    alt: 'Hannah, a woman with long dark hair looking at the camera',
    focus: '50% 30%',
  },
  {
    quote:
      'Six weeks after my hip replacement I walked the whole coast path to the harbour. My surgeon asked who my physio was.',
    name: 'Marcus Bell',
    context: 'Hip replacement recovery',
    photo: U + 'photo-1500648767791-00dcc994a43e' + Q,
    alt: 'Marcus, a man with a short beard smiling in daylight',
    focus: '50% 30%',
  },
];

const CARD_STAGGER_MS = 70;
const TIMING = {
  auto: { cover: 420, reveal: 680, rise: 560, lead: 30 },
  user: { cover: 300, reveal: 500, rise: 420, lead: 0 },
};

const EASE = [0.23, 1, 0.32, 1];
const SWEEP_EASE = 'cubic-bezier(0.77, 0, 0.175, 1)';
const OUT_EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

const TONE = {
  a: 'bg-primary text-white',
  b: 'bg-accent text-foreground',
};

const LOADED = new Set();

const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

/** Column geometry inside each card: top half / bottom half. */
const half = (at) => cn('absolute inset-x-0 h-1/2', at === 'start' ? 'top-0' : 'bottom-0');

/* ---------- Rise-in wrapper ---------- */
function Rise({ as = 'div', animate, delay, duration, className, style, children }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      style={style}
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration / 1000, ease: EASE, delay: delay / 1000 }}
    >
      {children}
    </Comp>
  );
}

/* ---------- Portrait ---------- */
function Portrait({ t, settle, eager, revealMs }) {
  const cached = !!t.photo && LOADED.has(t.photo);
  const [loaded, setLoaded] = React.useState(cached);
  const [failed, setFailed] = React.useState(false);
  const imgRef = React.useRef(null);

  useIsoLayoutEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      if (t.photo) LOADED.add(t.photo);
      setLoaded(true);
    }
  }, [t.photo]);

  const showFallback = !t.photo || failed;

  return (
    <motion.div
      className="absolute inset-0"
      initial={settle ? { scale: 1.08 } : false}
      animate={{ scale: 1 }}
      transition={{ duration: (revealMs * 1.9) / 1000, ease: EASE }}
    >
      <div
        className="bg-muted text-foreground absolute inset-0 grid place-items-center"
        aria-hidden={t.stat ? undefined : true}
      >
        {showFallback &&
          (t.logo ? (
            <img
              className="h-[34%] w-[46%] object-contain"
              src={t.logo}
              alt=""
              width={320}
              height={160}
              draggable={false}
            />
          ) : t.stat ? (
            <p className="grid justify-items-center gap-1.5 p-4 text-center">
              <b className="heading-xl">{t.stat.value}</b>
              <span className="text-body max-w-[22ch]">{t.stat.label}</span>
            </p>
          ) : (
            <span
              className="font-semibold tracking-tighter italic opacity-90 select-none"
              style={{ fontSize: 'clamp(40px, 8cqi, 72px)', lineHeight: 1 }}
            >
              {initials(t.name)}
            </span>
          ))}
      </div>

      {t.photo && !failed ? (
        <img
          ref={imgRef}
          src={t.photo}
          srcSet={unsplashSrcSet(t.photo) || undefined}
          sizes="(max-width: 720px) 100vw, 50vw"
          alt={t.alt || 'Portrait of ' + t.name}
          width={1200}
          height={1200}
          decoding="async"
          loading={eager ? 'eager' : 'lazy'}
          draggable={false}
          onLoad={() => {
            LOADED.add(t.photo);
            setLoaded(true);
          }}
          onError={() => setFailed(true)}
          className={cn(
            'absolute inset-0 size-full max-w-none object-cover transition-opacity duration-300 motion-reduce:transition-none',
            loaded ? 'opacity-100' : 'opacity-0',
            cached && 'transition-none'
          )}
          style={{ objectPosition: t.focus || '50% 35%' }}
        />
      ) : null}
    </motion.div>
  );
}

/* ---------- Quote tile (type is fitted to the column card half) ---------- */
function QuoteTile({ t, side, animate, delay, lead, rise, phase, coverMs, onFitted, contentKey }) {
  const figRef = React.useRef(null);
  const wordsRef = React.useRef(null);
  const size = quoteSize(t.quote);

  const fit = React.useCallback(() => {
    const fig = figRef.current;
    const words = wordsRef.current;
    if (!fig || !words) return;
    const cs = getComputedStyle(fig);
    const availH = fig.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const availW = fig.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (availH <= 0 || availW <= 0) return;

    const cap = { l: 19, m: 17, s: 15 }[size];
    const hi = Math.min(cap, availW / 14);
    const set = (n) => fig.style.setProperty('--cq-fs', n + 'px');

    const best = fitSize(11, hi, (n) => {
      set(n);
      return words.offsetHeight <= availH;
    });
    set(best);
    fig.dataset.fit = String(best);
    onFitted();
  }, [size, onFitted]);

  useIsoLayoutEffect(() => {
    fit();
  }, [fit, t.quote, t.name, t.context]);

  React.useEffect(() => {
    const fig = figRef.current;
    if (!fig || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => fit());
    ro.observe(fig);
    return () => ro.disconnect();
  }, [fit]);

  const covering = phase === 'cover';

  return (
    <div
      ref={figRef}
      data-quote=""
      className={cn(half(side), 'z-2 flex flex-col justify-center')}
      style={{ padding: '16px 20px' }}
    >
      <div
        ref={wordsRef}
        className="relative max-w-full"
        style={{
          opacity: covering ? 0 : 1,
          transform: covering ? 'translateY(-6px)' : 'none',
          transition: 'opacity 160ms ease, transform 160ms ease',
          transitionDelay: covering ? `${coverMs - 130 + delay}ms` : '0ms',
        }}
      >
        <div key={contentKey} className="relative">
          <Rise
            as="span"
            animate={animate}
            delay={delay + lead}
            duration={rise}
            className="pointer-events-none block opacity-30 select-none"
            style={{
              fontSize: 'calc(var(--cq-fs, 16px) * 1.8)',
              lineHeight: 0.8,
              height: '0.4em',
              marginBottom: '0.1em',
            }}
          >
            {'\u201C'}
          </Rise>

          <blockquote className="m-0">
            <Rise
              as="p"
              animate={animate}
              delay={delay + lead + 40}
              duration={rise}
              className="tracking-tight text-pretty"
              style={{
                fontSize: 'var(--cq-fs, 16px)',
                lineHeight: 1.28,
              }}
            >
              {t.quote}
            </Rise>
          </blockquote>

          <Rise
            as="div"
            animate={animate}
            delay={delay + lead + 120}
            duration={rise}
            className="mt-2.5 text-xs leading-snug"
          >
            <span className="block font-semibold">{t.name}</span>
            {t.context ? <span className="block opacity-80">{t.context}</span> : null}
          </Rise>
        </div>
      </div>
    </div>
  );
}

/* ---------- Main component ---------- */
export default function CheckerQuiltTestimonials({
  testimonials = DEFAULT_TESTIMONIALS,
  heading = 'Back on their feet, in their own words.',
  cta,
  rows = 1,
  columns = 4,
  autoplay = 8000,
  defaultPage = 0,
  height = 'clamp(320px, 66svh, 500px)',
  mobileHeight = 'min(380px, calc(100svh - 160px))',
  stackBelow = 720,
  ariaLabel = 'Testimonials',
  onChange,
  className,
}) {
  const list = testimonials.length ? testimonials : DEFAULT_TESTIMONIALS;
  const total = list.length;

  const rootRef = React.useRef(null);
  const quiltRef = React.useRef(null);
  const barRef = React.useRef(null);
  const [narrow, setNarrow] = React.useState(false);

  const activeCols = narrow ? 1 : Math.max(1, columns);
  const activeRows = narrow ? 1 : Math.max(1, rows);
  const perPage = activeCols * activeRows;
  const pages = pageCount(total, perPage);

  const startPage = wrap(Math.floor(defaultPage), pages);
  const [page, setPage] = React.useState(startPage);
  const [phase, setPhase] = React.useState('idle');
  const [dir, setDir] = React.useState('next');
  const [fast, setFast] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const [announce, setAnnounce] = React.useState(false);

  const pageRef = React.useRef(startPage);
  const targetRef = React.useRef(startPage);
  const phaseRef = React.useRef('idle');
  const timers = React.useRef([]);
  const perRef = React.useRef(perPage);
  const swipe = React.useRef(null);
  const elapsed = React.useRef(0);

  useIsoLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setNarrow(el.clientWidth < stackBelow);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width || el.clientWidth;
      setNarrow(w < stackBelow);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [stackBelow]);

  React.useEffect(() => {
    if (perRef.current === perPage) return;
    const next = remapPage(pageRef.current, perRef.current, perPage, total);
    perRef.current = perPage;
    pageRef.current = targetRef.current = next;
    setPage(next);
  }, [perPage, total]);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    const vis = () => setHidden(document.visibilityState === 'hidden');
    vis();
    document.addEventListener('visibilitychange', vis);
    return () => {
      mq.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', vis);
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  React.useEffect(() => {
    itemsOnPage(total, perPage, wrap(page + 1, pages)).forEach((i) => {
      const src = list[i]?.photo;
      if (src && !LOADED.has(src)) {
        const im = new Image();
        im.onload = () => LOADED.add(src);
        im.src = src;
      }
    });
  }, [page, perPage, pages, total, list]);

  const later = (fn, ms) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const go = React.useCallback(
    (delta, fromUser) => {
      if (pages < 2) return;
      if (fromUser) setAnnounce(true);
      targetRef.current = wrap(targetRef.current + delta, pages);

      const commit = () => {
        const p = targetRef.current;
        pageRef.current = p;
        setPage(p);
        setStep((s) => s + 1);
        onChange?.(p);
      };

      if (reduced) {
        commit();
        return;
      }
      if (phaseRef.current === 'cover' || phaseRef.current === 'arm') return;

      const tm = fromUser ? TIMING.user : TIMING.auto;
      const stagger = fromUser ? 40 : CARD_STAGGER_MS;
      setFast(fromUser);
      setDir(delta < 0 ? 'prev' : 'next');
      phaseRef.current = 'arm';
      setPhase('arm');

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          phaseRef.current = 'cover';
          setPhase('cover');
          later(() => {
            commit();
            phaseRef.current = 'reveal';
            setPhase('reveal');
            later(
              () => {
                if (phaseRef.current === 'reveal') {
                  phaseRef.current = 'idle';
                  setPhase('idle');
                }
              },
              tm.reveal + stagger + 120
            );
          }, tm.cover + stagger);
        })
      );
    },
    [pages, reduced, onChange]
  );

  const playing = autoplay > 0 && pages > 1 && !userPaused && !reduced;
  const running = playing && !hidden && !hovered && !focused;

  React.useEffect(() => {
    elapsed.current = 0;
    if (barRef.current) barRef.current.style.transform = 'scaleX(0)';
  }, [step]);

  React.useEffect(() => {
    if (!running) return;
    const duration = Math.max(1000, autoplay);
    let raf;
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      elapsed.current += now - last;
      last = now;
      const p = Math.min(1, elapsed.current / duration);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        go(1, false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, step, go, autoplay]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1, true);
    }
  };

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return;
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };

  const onPointerUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1, true);
  };

  const shown = itemsOnPage(total, perPage, page);
  const current = shown.map((i) => list[i]);
  const tm = fast ? TIMING.user : TIMING.auto;
  const stagger = fast ? 40 : CARD_STAGGER_MS;

  const syncSizes = React.useCallback(() => {
    const q = quiltRef.current;
    if (!q) return;
    const figs = Array.from(q.querySelectorAll('[data-quote]')).filter((f) => f.offsetParent !== null && f.dataset.fit);
    if (!figs.length) return;
    const min = Math.min(...figs.map((f) => Number(f.dataset.fit)));
    figs.forEach((f) => f.style.setProperty('--cq-fs', min + 'px'));
  }, []);

  useIsoLayoutEffect(() => {
    syncSizes();
  });

  const headingId = React.useId();

  const hiddenRight = 'inset(-1px -1px -1px 100%)';
  const hiddenLeft = 'inset(-1px 100% -1px -1px)';

  return (
    <section
      ref={rootRef}
      className={cn('py-6 sm:py-8', className)}
      aria-roledescription="carousel"
      aria-label={heading ? undefined : ariaLabel}
      aria-labelledby={heading ? headingId : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {/* Header + Controller */}
      <div className="relative mb-4">
        <div
          className={cn(
            'content-container flex flex-wrap justify-between gap-x-8 gap-y-4 py-3',
            narrow ? 'flex-col items-stretch' : 'items-end'
          )}
        >
          {heading ? (
            <h2 id={headingId} className="heading-lg max-w-[22ch] text-balance">
              {heading}
            </h2>
          ) : (
            <span />
          )}

          <div className={cn('flex flex-wrap items-center gap-2', narrow && 'w-full')}>
            {cta ? (
              <a
                href={cta.href || '#'}
                onClick={cta.onClick}
                className={cn('btn btn-primary group/cta', narrow ? 'w-full flex-[1_0_100%]' : 'mr-2')}
              >
                {cta.label}
                <Arrow dir="next" />
              </a>
            ) : null}

            {pages > 1 ? (
              <div className={cn('flex items-center gap-2', narrow && 'w-full')}>
                {/* <p
                  className={cn('text-sm tracking-wide whitespace-nowrap tabular-nums', narrow ? 'mr-auto' : 'mr-2')}
                  aria-hidden="true"
                >
                  <b className="font-semibold">{pad2(page + 1)}</b>
                  <span className="opacity-70"> / {pad2(pages)}</span>
                </p> */}

                <button
                  type="button"
                  aria-label="Previous testimonials"
                  onClick={() => go(-1, true)}
                  className="btn btn-outline border-foreground/25 text-foreground hover:bg-primary hover:border-primary size-10 p-0 hover:text-white"
                >
                  <Arrow dir="prev" />
                </button>

                {autoplay > 0 && !reduced ? (
                  <button
                    type="button"
                    aria-label={userPaused ? 'Play testimonials' : 'Pause testimonials'}
                    aria-pressed={userPaused}
                    onClick={() => setUserPaused((v) => !v)}
                    className="btn btn-outline border-foreground/25 text-foreground hover:bg-primary hover:border-primary size-10 p-0 hover:text-white"
                  >
                    <PlayPause playing={!userPaused} />
                  </button>
                ) : null}

                <button
                  type="button"
                  aria-label="Next testimonials"
                  onClick={() => go(1, true)}
                  className="btn btn-outline border-foreground/25 text-foreground hover:bg-primary hover:border-primary size-10 p-0 hover:text-white"
                >
                  <Arrow dir="next" />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* {playing ? (
          <div className="content-container relative h-0.5 overflow-hidden bg-foreground/15" aria-hidden="true">
            <div ref={barRef} className="bg-primary absolute inset-0 origin-left" style={{ transform: 'scaleX(0)' }} />
          </div>
        ) : null} */}
      </div>

      {/* 2 Small Column Cards */}
      <div className="content-container">
        <div
          ref={quiltRef}
          role="group"
          tabIndex={0}
          aria-label={`Testimonials ${page + 1} of ${pages}. Use the arrow keys to move.`}
          onKeyDown={onKey}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipe.current = null)}
          className="focus-visible:after:ring-primary relative grid touch-pan-y gap-4 outline-none after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:after:ring-4 focus-visible:after:ring-inset"
          style={{
            height: narrow ? mobileHeight : height,
            gridTemplateColumns: `repeat(${activeCols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${activeRows}, minmax(0, 1fr))`,
          }}
        >
          {current.map((t, idx) => {
            const row = Math.floor(idx / activeCols);
            const col = idx % activeCols;
            const side = fieldSide(page, row, col);
            const photoAt = side === 'start' ? 'end' : 'start';
            const tone = fieldTone(page, row, col, perPage);
            const delay = col * stagger;
            const key = `${page}:${shown[idx]}`;

            const covering = phase === 'cover';
            const clipTransition = covering
              ? `clip-path ${tm.cover}ms ${SWEEP_EASE}, background-color 300ms ease`
              : phase === 'reveal'
                ? `clip-path ${tm.reveal}ms ${OUT_EASE}, background-color 300ms ease`
                : 'background-color 300ms ease';

            const restClip = side === 'start' ? 'inset(-1px -1px 50% -1px)' : 'inset(50% -1px -1px -1px)';

            const fieldStyle = {
              clipPath: restClip,
              transition: 'background-color 300ms ease',
            };

            const enter = dir === 'prev' ? hiddenLeft : hiddenRight;
            const exit = dir === 'prev' ? hiddenRight : hiddenLeft;
            const sweepStyle = {
              clipPath: covering ? 'inset(-1px)' : phase === 'reveal' ? exit : enter,
              transition: phase === 'cover' || phase === 'reveal' ? clipTransition : 'none',
              transitionDelay: `${delay}ms`,
            };

            return (
              <div
                key={idx}
                role="group"
                aria-roledescription="slide"
                aria-label={`${shown[idx] + 1} of ${total}`}
                className={cn('relative isolate flex flex-col overflow-hidden rounded-xl', TONE[tone])}
              >
                <div className={half(photoAt)}>
                  <div className="absolute inset-0 overflow-hidden">
                    <Portrait key={key} t={t} settle={step > 0 && !reduced} eager={step === 0} revealMs={tm.reveal} />
                  </div>
                </div>

                <div aria-hidden="true" className={cn('absolute inset-0 z-1', TONE[tone])} style={fieldStyle} />
                <div aria-hidden="true" className={cn('absolute inset-0 z-1', TONE[tone])} style={sweepStyle} />

                <QuoteTile
                  t={t}
                  side={side}
                  animate={step > 0 && !reduced}
                  delay={delay}
                  lead={tm.lead}
                  rise={tm.rise}
                  phase={phase}
                  coverMs={tm.cover}
                  contentKey={key}
                  onFitted={syncSizes}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="sr-only" aria-live={announce && !running ? 'polite' : 'off'} aria-atomic="true">
        {current.map((t) => `${t.name}: ${t.quote}`).join(' ')}
      </div>
    </section>
  );
}

export function CheckerQuiltTestimonialsDemo() {
  return <CheckerQuiltTestimonials cta={{ label: 'Book an assessment', href: '#book' }} />;
}
