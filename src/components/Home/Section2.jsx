import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const values = {
  title: 'Learn the craft behind every great design',
  description: 'Hands-on courses taught by working designers, built to fit around your schedule.',
  socialProof: 'Join 40,000+ Makers Learning With Us',
  cards: [
    {
      title: 'Design Fundamentals',
      subtitle: 'Starting at $29 per month',
      image: '/public/home/airfocus-DvQIwyafV7A-unsplash.jpg',
      imageAlt: 'Designers collaborating at a shared desk',
      cta: { text: 'Get Started', link: '#' },
    },
    {
      title: 'Advanced Motion',
      subtitle: 'Starting at $29 per month',
      image: '/public/home/brooke-cagle-g1Kr4Ozfoac-unsplash.jpg',
      imageAlt: 'Designer working on a laptop in a studio',
      cta: { text: 'Get Started', link: '#' },
    },
  ],
};

const VARIANTS = {
  standard: {
    section: 'section-padding',
    gap: 'gap-12 sm:gap-16',
    grid: 'gap-5 sm:gap-6',
    card: 'aspect-[16/10]',
    cardBody: 'p-6 sm:p-8',
  },
  compact: {
    section: 'py-12 sm:py-16',
    gap: 'gap-10 sm:gap-12',
    grid: 'gap-4 sm:gap-5',
    card: 'aspect-[16/11]',
    cardBody: 'p-5 sm:p-6',
  },
};

function FeatureCard({ card, vs }) {
  return (
    <div className={cn('border-border bg-surface relative isolate w-full overflow-hidden rounded-xl border', vs.card)}>
      <img
        src={card.image}
        alt={card.imageAlt ?? ''}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/45 via-25% to-transparent to-50%"
      />

      {/* Text sits on a dark image overlay, so it stays white in both themes */}
      <div className={cn('flex h-full flex-col items-start justify-end text-white', vs.cardBody)}>
        <h3 className="heading-md text-2xl sm:text-3xl">{card.title}</h3>
        {card.subtitle && <p className="mt-1.5 text-sm font-medium text-white/85">{card.subtitle}</p>}

        {card.cta && (
          <a
            href={card.cta.link}
            className="focus-visible:ring-primary mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-semibold hover:underline focus-visible:ring-2 focus-visible:outline-none"
          >
            {card.cta.text}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}

export function Hero08({ title, description, socialProof, cards, variant = 'standard' }) {
  const vs = VARIANTS[variant] ?? VARIANTS.standard;

  return (
    <section className="text-foreground relative isolate w-full overflow-hidden">
      <div className={cn('content-container relative z-10 flex flex-col', vs.section, vs.gap)}>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
          {title && <h2 className="heading-lg">{title}</h2>}

          <div className="flex flex-col items-start gap-5">
            {description && <p className="text-muted max-w-md text-sm leading-relaxed sm:text-base">{description}</p>}
            {socialProof && <p className="heading-sm">{socialProof}</p>}
          </div>
        </div>

        {cards?.length > 0 && (
          <div className="w-full">
            <div className={cn('grid grid-cols-1 md:grid-cols-2', vs.grid)}>
              {cards.map((card) => (
                <FeatureCard key={card.title} card={card} vs={vs} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Section2() {
  return <Hero08 {...values} />;
}
