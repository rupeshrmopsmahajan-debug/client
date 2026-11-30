import { useMemo, useRef } from 'react';
import { motion, MotionConfig, useInView } from 'motion/react';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const EASE = [0.42, 0, 0, 1];
const REVEAL_EASE = [0.22, 1, 0.36, 1];

const ROWS = [
  {
    tone: 'primary',
    eyebrow: 'For demand gen teams',
    title: 'Launch campaigns with confidence',
    body: 'Every campaign is checked from audience match to lead validation, so what reaches sales is ready to talk.',
    cta: { label: 'Explore lead generation', href: '#bant-lead-gen' },
    visual: 'checklist',
    data: {
      title: 'Campaign launch checklist',
      rows: [
        { label: 'Audience match', value: 'Approved' },
        { label: 'BANT criteria', value: 'Verified' },
        { label: 'Lead validation', value: 'Done in 48 hrs' },
        { label: 'CRM handoff', value: 'Confirmed' },
      ],
      stat: { value: 98, suffix: '%', label: 'Leads accepted by sales' },
    },
  },
  {
    tone: 'surface',
    reverse: true,
    eyebrow: 'For growth leaders',
    title: 'Plan, launch and scale',
    body: 'We map the full program timeline up front, so every stakeholder knows what happens next and when.',
    cta: { label: 'Explore our methodology', href: '#our-philosophy' },
    visual: 'timeline',
    data: {
      title: 'Your path to pipeline',
      stages: [
        { label: 'Discovery & setup', weeks: 2 },
        { label: 'Launch & optimize', weeks: 3 },
      ],
      total: 5,
      note: 'Qualified leads flowing by week five',
    },
  },
];

/* ---------- Copy reveal (replaces GSAP + ScrollTrigger) ---------- */
const copyContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const copyItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: REVEAL_EASE } },
};

/* ---------- Odometer ---------- */
function Reel({ digit, lh, delay }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={{ y: 0 }}
        animate={{ y: -digit * lh }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="block" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, size, run, suffix = '' }) {
  const lh = Math.round(size * 1.05);

  return (
    <span
      className="inline-flex font-semibold tabular-nums"
      style={{ fontSize: size, height: lh, lineHeight: `${lh}px` }}
      role="img"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true" className="inline-flex select-none">
        {String(value)
          .split('')
          .map((c, i) => (
            <Reel key={i} digit={run ? Number(c) : 0} lh={lh} delay={0.3 + i * 0.08} />
          ))}
        {suffix}
      </span>
    </span>
  );
}

/* ---------- Visuals ---------- */
function ChecklistVisual({ title, rows, stat, inView }) {
  const show = inView ? { opacity: 1, y: 0 } : undefined;

  return (
    <div className="relative mt-14 w-[min(380px,78vw)]">
      <motion.div
        className="bg-foreground text-background rounded-item absolute -top-20 -right-1 z-10 px-5 py-4 shadow-lg md:-right-16"
        initial={{ opacity: 0, y: 24 }}
        animate={show}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        <div className="text-primary">
          <Odometer value={stat.value} size={44} run={inView} suffix={stat.suffix} />
        </div>
        <p className="text-background/70 mt-1 text-sm">{stat.label}</p>
      </motion.div>

      <motion.div
        className="rounded-card border border-white/20 bg-white/10 p-2 backdrop-blur-md"
        initial={{ opacity: 0, y: 60 }}
        animate={show}
        transition={{ duration: 0.95, ease: EASE }}
      >
        <div className="bg-surface text-foreground rounded-lg p-4">
          <p className="heading-md pb-3">{title}</p>
          <ul>
            {rows.map((r, i) => (
              <motion.li
                key={r.label}
                className="border-border flex items-center justify-between gap-4 border-t py-2.5 text-sm"
                initial={{ opacity: 0, y: 14 }}
                animate={show}
                transition={{ duration: 0.7, ease: EASE, delay: 0.35 + i * 0.09 }}
              >
                <span className="text-muted-foreground flex items-center gap-2">
                  <motion.span
                    className="bg-primary grid size-4 place-items-center rounded-full text-white"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : undefined}
                    transition={{ type: 'spring', bounce: 0.5, duration: 0.5, delay: 0.8 + i * 0.2 }}
                  >
                    <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                  </motion.span>
                  {r.label}
                </span>
                <span className="font-medium">{r.value}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

function TimelineVisual({ title, stages, total, note, inView }) {
  // Pure computation: each bar starts where the previous one ends.
  const bars = useMemo(
    () =>
      stages.reduce((acc, s) => {
        const prev = acc[acc.length - 1];
        return [...acc, { ...s, start: prev ? prev.start + prev.weeks : 0 }];
      }, []),
    [stages]
  );

  return (
    <motion.div
      className="border-border bg-surface text-foreground rounded-card w-[min(440px,80vw)] border p-5"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.95, ease: EASE }}
    >
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">{total} weeks</span>
      </div>

      <div className="bg-background mt-4 flex h-10 overflow-hidden rounded-lg">
        {bars.map((s, i) => (
          <motion.div
            key={s.label}
            className={cn(
              'flex h-full items-center px-3 text-xs font-medium',
              i === 0 ? 'bg-primary text-white' : 'bg-foreground text-background'
            )}
            style={{ width: `${(s.weeks / total) * 100}%`, transformOrigin: 'left' }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: 0.4 + (s.start / total) * 1.2 }}
          >
            <span className="truncate">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="text-muted-foreground mt-2 flex justify-between text-xs tabular-nums" aria-hidden="true">
        {Array.from({ length: total + 1 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </div>

      <motion.p
        className="text-muted-foreground mt-4 flex items-center gap-2 text-sm"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span className="bg-foreground text-background rounded-sm px-1.5 py-0.5 text-xs font-semibold">Then</span>
        {note}
      </motion.p>
    </motion.div>
  );
}

const VISUALS = { checklist: ChecklistVisual, timeline: TimelineVisual };

/* Decorative vertical lines on both edges of the visual panel */
function EdgeLines({ side, direction }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-y-0 w-1/4 opacity-30', side)}
      style={{
        backgroundImage: 'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 9px)',
        maskImage: `linear-gradient(${direction}, #000, transparent)`,
        WebkitMaskImage: `linear-gradient(${direction}, #000, transparent)`,
      }}
    />
  );
}

/* ---------- Feature row ---------- */
function FeatureRow({ eyebrow, title, body, cta, visual, data, reverse, tone }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, margin: '0px 0px -25% 0px' });
  const Visual = VISUALS[visual];
  const isPrimary = tone === 'primary';

  return (
    <div ref={rowRef} className="grid w-full items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
      <motion.div
        className={cn('max-w-md', reverse && 'md:order-2')}
        variants={copyContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.p variants={copyItem} className="text-primary text-xs font-semibold tracking-[0.16em] uppercase">
          {eyebrow}
        </motion.p>
        <motion.h2 variants={copyItem} className="heading-lg mt-4 text-balance">
          {title}
        </motion.h2>
        <motion.p variants={copyItem} className="text-lead mt-4">
          {body}
        </motion.p>
        {cta && (
          <motion.div variants={copyItem} className="mt-7">
            <a href={cta.href} className="btn btn-outline">
              {cta.label}
              <ChevronRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </motion.div>

      <div
        className={cn(
          'rounded-card relative flex w-full items-center justify-center overflow-hidden px-5 py-16 md:aspect-7/5 md:px-8 md:py-0',
          isPrimary
            ? 'from-primary to-secondary bg-linear-to-br text-white'
            : 'border-border bg-surface text-foreground border',
          reverse && 'md:order-1'
        )}
      >
        <EdgeLines side="left-0" direction="90deg" />
        <EdgeLines side="right-0" direction="270deg" />
        <div className="relative">
          <Visual {...data} inView={inView} />
        </div>
      </div>
    </div>
  );
}

export default function Section7() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-background text-foreground w-full">
        <div className="content-container flex flex-col gap-24">
          {ROWS.map((row) => (
            <FeatureRow key={row.title} {...row} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
