import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

const variantStyles = {
  standard: {
    section: 'section-padding',
    header: 'gap-8 lg:gap-16',
    content: 'gap-12 sm:gap-16',
    grid: 'gap-5 sm:gap-6',
    card: 'aspect-16/10',
    cardTitle: 'text-2xl sm:text-3xl',
    cardBody: 'p-6 sm:p-8',
  },
  compact: {
    section: 'py-12 sm:py-16',
    header: 'gap-8 lg:gap-12',
    content: 'gap-10 sm:gap-12',
    grid: 'gap-4 sm:gap-5',
    card: 'aspect-16/11',
    cardTitle: 'text-xl sm:text-2xl',
    cardBody: 'p-5 sm:p-6',
  },
};

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const mediaItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function Reveal({ active, variants = item, className, children }) {
  if (!active) return <div className={className}>{children}</div>;

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}

function FeatureCard({ card, vs }) {
  const titleClass = card.invert ? 'text-white' : 'text-foreground';
  const subtitleClass = card.invert ? 'text-white/80' : 'text-muted-foreground';

  return (
    <article
      className={cn('border-border bg-surface rounded-card relative isolate w-full overflow-hidden border', vs.card)}
    >
      {card.image && (
        <img
          src={card.image}
          alt={card.imageAlt ?? ''}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
      )}

      {card.invert && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-br from-black/50 via-black/20 to-transparent"
        />
      )}

      <div className={cn('flex h-full flex-col items-start', vs.cardBody)}>
        <h3 className={cn('font-semibold tracking-tight', vs.cardTitle, titleClass)}>{card.title}</h3>
        {card.subtitle && <p className={cn('mt-1 text-sm', subtitleClass)}>{card.subtitle}</p>}
      </div>
    </article>
  );
}

export function Hero08({ title, description, socialProof, cards, animation = 'none', variant = 'standard' }) {
  const reduce = useReducedMotion();
  const animate = animation === 'subtle' && !reduce;
  const vs = variantStyles[variant] ?? variantStyles.standard;

  return (
    <section className="bg-background text-foreground relative isolate w-full overflow-hidden">
      <motion.div
        className={cn('content-container relative z-10 flex flex-col', vs.section, vs.content)}
        variants={animate ? container : undefined}
        initial={animate ? 'hidden' : false}
        whileInView={animate ? 'visible' : undefined}
        viewport={{ once: true, margin: '-80px' }}
      >
        <Reveal active={animate} className={cn('grid grid-cols-1 items-end lg:grid-cols-2', vs.header)}>
          {title && <h2 className="heading-lg text-balance">{title}</h2>}

          <div className="flex flex-col items-start gap-5">
            {description && <p className="text-lead max-w-md">{description}</p>}
            {socialProof && <p className="heading-md">{socialProof}</p>}
          </div>
        </Reveal>

        {cards?.length > 0 && (
          <Reveal active={animate} variants={mediaItem} className="w-full">
            <div className={cn('grid grid-cols-1 md:grid-cols-2', vs.grid)}>
              {cards.map((card) => (
                <FeatureCard key={card.title} card={card} vs={vs} />
              ))}
            </div>
          </Reveal>
        )}
      </motion.div>
    </section>
  );
}

const values = {
  title: 'Learn the craft behind every great design',
  description: 'Hands-on courses taught by working designers, built to fit around your schedule.',
  socialProof: 'Join 40,000+ Makers Learning With Us',
  cards: [
    {
      title: 'Design Fundamentals',
      subtitle: 'Starting at $29 per month',
      image: '/home/carlos-gil-NujX4F9S_mo-unsplash.jpg',
      imageAlt: 'Designers collaborating at a shared desk',
      invert: true,
    },
    {
      title: 'Advanced Motion',
      subtitle: 'Starting at $29 per month',
      image: '/home/donn-strain-pdJ67ZGJnSI-unsplash.jpg',
      imageAlt: 'Designer working on a laptop in a studio',
      invert: true,
    },
  ],
  animation: 'subtle',
};

export default function Hero08Demo() {
  return <Hero08 {...values} />;
}
