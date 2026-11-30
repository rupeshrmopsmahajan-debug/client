import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function pose(p, i, reduced) {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
  const depth = clamp(p - i, 0, 3);
  if (reduced)
    return { y: 0, scale: 1, rx: 0, rz: 0, shade: Math.min(depth, 1) * 0.5, opacity: enter >= 1 ? 1 : enter };
  const e = easeOut(enter);
  return {
    y: (1 - e) * 130 - depth * 3.2,
    scale: (1 - depth * 0.07) * (0.9 + 0.1 * e),
    rx: (1 - e) * 22 - depth * 9,
    rz: (1 - e) * (i % 2 ? 5 : -5) + 0,
    shade: Math.min(depth, 2) * 0.34,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  };
}

const toTransform = (q) =>
  'translate3d(0,' +
  q.y.toFixed(3) +
  '%,0) perspective(1400px) rotateX(' +
  q.rx.toFixed(3) +
  'deg) rotateZ(' +
  q.rz.toFixed(3) +
  'deg) scale(' +
  q.scale.toFixed(4) +
  ')';

const pad2 = (n) => (n < 10 ? '0' : '') + n;

const MONO = 'ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace';

const CSS =
  '.tss-track{position:relative;width:100%}' +
  '.tss-stage{position:sticky;top:0;display:flex;flex-direction:column;overflow:hidden;background:var(--color-background);color:var(--color-foreground);box-sizing:border-box;padding:clamp(20px,4vh,44px) 16px clamp(20px,4vh,40px)}' +
  '.tss-head{position:relative;z-index:5;width:100%;max-width:1280px;margin:0 auto 22px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-left: auto; margin-right: auto; width: 100%; padding-left: 1rem; padding-right: 1rem;}' +
  '.tss-eyebrow{font:500 11px/1 ' +
  MONO +
  ';letter-spacing:.12em;color:var(--color-muted-foreground);display:flex;align-items:center;gap:12px}' +
  '.tss-count b{font-weight:500;color:var(--color-foreground);font-size:22px;letter-spacing:0}' +
  '.tss-rail{width:90px;height:2px;border-radius:2px;background:var(--color-border);overflow:hidden}' +
  '.tss-rail i{display:block;height:100%;width:100%;background:var(--color-foreground);transform-origin:0 50%;transform:scaleX(0)}' +
  '.tss-deck{position:relative;flex:1;width:100%;max-width:1280px;margin:clamp(24px,6vh,60px) auto 0;min-height:0}' +
  '.tss-card{position:absolute;inset:0;border-radius:30px;overflow:hidden;transform-origin:50% 0;will-change:transform;backface-visibility:hidden;background:#0c0c0e;color:#fff;' +
  'box-shadow:0 1px 0 rgba(255,255,255,.18) inset,0 0 0 1px rgba(0,0,0,.08),0 50px 90px -40px rgba(8,10,20,.55),0 18px 0px -40px rgba(8,10,20,.45)}' +
  '.tss-card>img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;transform:scale(1.06)}' +
  ".tss-card::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(6,7,12,.82) 0%,rgba(6,7,12,.55) 38%,rgba(6,7,12,0) 70%),linear-gradient(0deg,rgba(6,7,12,.6),rgba(6,7,12,0) 45%)}" +
  '.tss-shade{position:absolute;inset:0;z-index:4;background:#05060a;opacity:0;pointer-events:none}' +
  '.tss-body{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3.4vw,44px)}' +
  '.tss-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}' +
  '.tss-num{font:400 clamp(56px,9vw,112px)/.8 Georgia,serif;letter-spacing:-.04em;color:var(--tss-accent);opacity:.95}' +
  '.tss-kicker{font:500 11px/1 ' +
  MONO +
  ';letter-spacing:.12em;text-transform:uppercase;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.12);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2)}' +
  '.tss-bottom{max-width:520px;display:flex;flex-direction:column;gap:14px}' +
  '.tss-title{margin:0;font:600 clamp(28px,4.2vw,52px)/1.05 Georgia,serif;letter-spacing:-.02em;color:#fff}' +
  '.tss-desc{margin:0;font-size:clamp(14px,1.3vw,17px);line-height:1.55;color:rgba(255,255,255,.8)}' +
  '.tss-tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}' +
  '.tss-tags li{display:flex;align-items:center;gap:8px;font-size:12px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.18)}' +
  '.tss-tags li::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--tss-accent)}' +
  '.tss-foot{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-top:6px}' +
  '.tss-price{display:flex;flex-direction:column;gap:2px}';

function TiltStackScroll({
  cards,
  heading = 'Five ways up the mountain',
  height = '100svh',
  snap = true,
  className = '',
}) {
  const track = useRef(null);
  const els = useRef([]);
  const shades = useRef([]);
  const count = useRef(null);
  const rail = useRef(null);
  const headWords = useRef(null);
  const n = cards.length;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    let last = -1;
    let p = 0;

    const paint = () => {
      for (let i = 0; i < n; i++) {
        const el = els.current[i];
        if (!el) continue;
        const q = pose(p, i, reduced);
        el.style.transform = toTransform(q);
        el.style.opacity = String(q.opacity);
        const sh = shades.current[i];
        if (sh) sh.style.opacity = String(q.shade);
      }
      const idx = Math.round(p);
      if (idx !== last && count.current) {
        last = idx;
        count.current.textContent = pad2(idx + 1);
      }
      if (rail.current) rail.current.style.transform = 'scaleX(' + (n > 1 ? p / (n - 1) : 1).toFixed(4) + ')';
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        p = self.progress * Math.max(n - 1, 0);
        paint();
      },
      snap:
        snap && !reduced && n > 1
          ? { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: 'power2.inOut' }
          : undefined,
    });
    paint();

    // Entrance: the heading words rise, the first card lands from a tilt.
    // In a context so a StrictMode remount reverts the from() states instead of freezing them.
    const ctx = gsap.context(() => {
      if (reduced) return;
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      const words = headWords.current ? headWords.current.querySelectorAll('.tss-w') : [];
      intro.from(words, { yPercent: 110, opacity: 0, rotate: 4, duration: 1.1, stagger: 0.06 }, 0.1);
      if (els.current[0])
        intro.from(
          els.current[0],
          { yPercent: 18, rotateX: 18, scale: 0.92, opacity: 0, duration: 1.4, clearProps: 'rotateX' },
          0.25
        );
      intro.eventCallback('onComplete', paint);
    });

    const on = () => {
      reduced = mq.matches;
      paint();
    };
    mq.addEventListener('change', on);
    return () => {
      mq.removeEventListener('change', on);
      trigger.kill();
      ctx.revert();
      paint();
    };
  }, [n, snap]);

  return (
    <div
      ref={track}
      className={'tss-track ' + className}
      style={{ height: 'calc(' + height + ' * ' + Math.max(n, 1) + ')' }}
    >
      <style>{CSS}</style>
      <section className="tss-stage" style={{ height }} aria-roledescription="carousel" aria-label={heading}>
        <header className="tss-head">
          <div className="block max-w-md space-y-4">
            <h2 className="heading-lg">{heading}</h2>
            <p className="text-lead">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, amet assumenda ducimus?
            </p>
          </div>
        </header>
        <div className="tss-deck">
          {cards.map((c, i) => (
            <article
              key={c.title + i}
              className="tss-card"
              ref={(el) => {
                els.current[i] = el;
              }}
              style={{ zIndex: i + 1, ['--tss-accent']: c.accent ?? '#f4d35e' }}
              aria-roledescription="slide"
              aria-label={pad2(i + 1) + ' of ' + pad2(n) + ': ' + c.title}
            >
              <img src={c.image} alt={c.alt ?? ''} draggable={false} loading={i < 2 ? 'eager' : 'lazy'} />

              <div className="tss-body">
                <div className="tss-top">
                  {/* <span className="tss-num">{pad2(i + 1)}</span> */}
                  <span className="tss-kicker">{c.kicker}</span>
                </div>

                <div className="tss-bottom">
                  <h3 className="tss-title">{c.title}</h3>
                  <p className="tss-desc">{c.description}</p>

                  <ul className="tss-tags">
                    {c.tags?.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  <div className="tss-foot">
                    {/* <div className="tss-price">
        <strong>{c.price}</strong>
        <span>{c.priceNote}</span>
      </div> */}
                    <button type="button" className="btn btn-primary">
                      Book this route →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

const SEA = '/home/austin-distel-mpN7xjKQ_Ns-unsplash.jpg';
const WAVES = '/home/brooke-cagle-g1Kr4Ozfoac-unsplash.jpg';
const LAVENDER = '/home/carlos-gil-NujX4F9S_mo-unsplash.jpg';
const NIGHT = '/home/donn-strain-pdJ67ZGJnSI-unsplash.jpg';

export default function Section3() {
  return (
    <TiltStackScroll
      eyebrow="Summer routes · 2026"
      heading="Five ways up the mountain"
      cards={[
        {
          title: 'Above the Cloud Sea',
          kicker: '7 days · Valais',
          description:
            'Hut to hut along the high ridges, timed so you wake above the inversion. Packs carried ahead, mountain guide included.',
          image: SEA,
          tags: ['Hut stays', 'Guide', '2,900 m'],
          price: '€1,840',
          priceNote: 'per person',
          accent: '#f6c177',
        },

        {
          title: 'The Coast Path North',
          kicker: '6 days · Atlantic',
          description:
            'Cliff tops, sea pools and a lighthouse at the end of every day. Wild swims are optional, the chowder is not.',
          image: WAVES,
          tags: ['Coastal', 'Swims', 'B&Bs'],
          price: '€1,120',
          priceNote: 'per person',
          accent: '#8fd3f4',
        },
        {
          title: 'Lavender & Still Water',
          kicker: '5 days · Provence',
          description:
            'Slow loops through the plateau in bloom, with evenings by the lake and a long lunch in a different village each day.',
          image: LAVENDER,
          tags: ['Slow', 'Food', 'June only'],
          price: '€1,390',
          priceNote: 'per person',
          accent: '#c9b6ff',
        },
        {
          title: 'Summit Under Stars',
          kicker: '3 days · Mont Blanc',
          description:
            'A night ascent for experienced climbers, roped up by headlamp to stand on top for sunrise. Crampons and fitness required.',
          image: NIGHT,
          tags: ['Hard', 'Night climb', '4,000 m'],
          price: '€2,250',
          priceNote: 'per climber',
          accent: '#ff9e7a',
        },
      ]}
    />
  );
}
