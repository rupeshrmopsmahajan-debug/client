import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { cn } from '../../lib/utils';

const DATA = {
  title: 'Measurable impact across',
  titleAccent: 'every campaign',
  description: 'The results our B2B clients see from demand generation programs built around their buyers.',
  metrics: [
    { value: 148, suffix: 'k+', label: 'Qualified leads delivered', tag: 'Scale' },
    { value: 99, suffix: '%', label: 'Campaigns delivered on schedule', tag: 'Reliability' },
    { value: 6, suffix: 'x', label: 'Average return on campaign spend' },
    { value: 34, suffix: '+', label: 'B2B industries served' },
    { value: 6, suffix: '', label: 'Media properties in our network' },
  ],
};

const EASE = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.08 * i, ease: EASE } }),
};

const VARIANTS = {
  featured: {
    card: 'bg-primary text-white min-h-80 p-8 sm:p-10 lg:col-span-5 lg:min-h-full',
    value: 'text-6xl sm:text-7xl',
    label: 'max-w-xs text-lg text-white/90 sm:text-xl',
    rings: 'rings-featured -top-14 -right-14 size-56 text-white sm:size-64',
  },
  default: {
    card: 'bg-surface border-border border min-h-56 p-7 sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-muted text-base sm:text-lg',
    bar: true,
  },
  dark: {
    card: 'bg-foreground text-background min-h-56 p-7 sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-background/75 text-base sm:text-lg',
    rings: 'rings-dark -right-16 -bottom-16 size-52 text-background opacity-20',
  },
};

function CountUp({ to, duration = 1.8, suffix = '', start = false, className }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue(to);
      return;
    }

    let frame;
    let t0 = null;

    const step = (t) => {
      if (t0 === null) t0 = t;
      const progress = Math.min((t - t0) / (duration * 1000), 1);
      setValue(to * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, to, duration, reduce]);

  return (
    <span className={cn('block leading-none font-semibold tracking-tight tabular-nums', className)}>
      {Math.round(value).toLocaleString()}
      {suffix}
    </span>
  );
}

function Rings({ className }) {
  return (
    <svg className={cn('pointer-events-none absolute', className)} viewBox="0 0 240 240" fill="none" aria-hidden="true">
      {[114, 94, 74, 54, 34].map((r) => (
        <circle key={r} cx="120" cy="120" r={r} stroke="currentColor" strokeOpacity="0.16" />
      ))}
    </svg>
  );
}

function StatCard({ metric, index, variant = 'default', inView }) {
  const v = VARIANTS[variant];

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={cn('relative flex flex-col justify-between overflow-hidden rounded-xl', v.card)}
    >
      {v.rings && <Rings className={v.rings} />}

      <div className="relative z-10">
        {metric.tag && variant === 'featured' && (
          <span className="mb-10 inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wide uppercase">
            {metric.tag}
          </span>
        )}
        <CountUp to={metric.value} suffix={metric.suffix} start={inView} className={v.value} />
        {v.bar && <div className="bg-secondary mt-5 h-1.5 w-12 rounded-full" />}
      </div>

      <p className={cn('relative z-10 mt-6 leading-snug font-semibold', v.label)}>{metric.label}</p>
    </motion.article>
  );
}

export default function Section5({ data = DATA }) {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 'some' });

  const [featured, ...rest] = data.metrics;

  useEffect(() => {
    if (!inView || reduce) return;

    const ctx = gsap.context(() => {
      gsap.to('.rings-featured', {
        rotation: 36,
        scale: 1.08,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.rings-dark', { rotation: -28, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, sectionRef);

    return () => ctx.revert();
  }, [inView, reduce]);

  return (
    <section ref={sectionRef} className="content-container section-padding overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end"
      >
        <h2 className="heading-lg lg:w-7/12">
          {data.title} <span className="text-primary">{data.titleAccent}</span>
        </h2>
        <p className="text-muted border-border text-base leading-relaxed sm:text-lg lg:w-5/12 lg:border-l lg:pl-8">
          {data.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {featured && <StatCard metric={featured} index={0} variant="featured" inView={inView} />}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {rest.slice(0, 4).map((metric, i, list) => (
            <StatCard
              key={metric.label}
              metric={metric}
              index={i + 1}
              variant={i === list.length - 1 ? 'dark' : 'default'}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
