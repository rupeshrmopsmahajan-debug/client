import { ArrowUpRight } from 'lucide-react';

const DISC = 64;
const BLOCK = 80;
const FILLET = 28;
const PAGE_BG = 'var(--background)';

const NOTCH_BLOCK_STYLE = {
  borderTopLeftRadius: BLOCK - DISC / 2,
  background: PAGE_BG,
};

const FILLET_BACKGROUND = `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${PAGE_BG} ${FILLET}px)`;

const FILLETS = [
  { bottom: BLOCK, right: 0, width: FILLET, height: FILLET, background: FILLET_BACKGROUND },
  { bottom: 0, right: BLOCK, width: FILLET, height: FILLET, background: FILLET_BACKGROUND },
];

const IMAGES = [
  '/public/home/cabri-caldwell-Iv-n0OVJgCs-unsplash.jpg',
  '/public/home/austin-distel-mpN7xjKQ_Ns-unsplash.jpg',
  '/public/home/carlos-gil-NujX4F9S_mo-unsplash.jpg',
];

const PROJECTS = [
  {
    title: 'SaaS Pipeline Acceleration',
    description:
      'A BANT lead generation program that gave a growing SaaS team a steady flow of sales-ready conversations.',
    image: IMAGES[0],
    badge: 'Technology',
    tags: ['BANT Lead Gen', 'SQL Generation'],
    href: '#client-success-stories',
  },
  {
    title: 'FinTech Executive Reach',
    description: 'Booked meetings with senior decision-makers at target accounts through account-based outreach.',
    image: IMAGES[1],
    badge: 'FinTech',
    tags: ['Executive Appointments', 'ABM'],
    href: '#client-success-stories',
  },
  {
    title: 'Healthcare Webinar Series',
    description: 'A webinar program that filled every session with the right audience and followed up on each lead.',
    image: IMAGES[2],
    badge: 'Life Sciences',
    tags: ['Webinar Acceleration', 'Email Marketing'],
    href: '#client-success-stories',
  },
];

function NotchedProjectCard({ href, title, description, image, imageAlt = '', badge, tags = [] }) {
  return (
    <a
      href={href}
      className="group focus-visible:ring-primary focus-visible:ring-offset-background rounded-card flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
    >
      <div className="relative">
        {/* Cover */}
        <div className="bg-surface border-border rounded-card relative aspect-4/3 overflow-hidden border">
          <img
            src={image}
            alt={imageAlt}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            sizes="(min-width: 768px) 33vw, 100vw"
            className="absolute inset-0 size-full object-cover grayscale transition-[filter,scale] duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
              <span className="rounded-control border border-white/40 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {badge}
              </span>
            </div>
          )}
        </div>

        {/* Notch cutout */}
        <div aria-hidden="true" className="absolute right-0 bottom-0 size-20" style={NOTCH_BLOCK_STYLE} />
        {FILLETS.map((style, i) => (
          <div key={i} aria-hidden="true" className="absolute" style={style} />
        ))}

        {/* Arrow disc */}
        <span
          aria-hidden="true"
          className="bg-surface text-foreground border-border group-hover:border-primary group-hover:bg-primary absolute right-0 bottom-0 flex size-16 items-center justify-center rounded-full border transition-[background-color,border-color,color,scale] duration-300 group-hover:scale-105 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
        </span>
      </div>

      <h3 className="heading-md mt-5 text-2xl">{title}</h3>
      {description && <p className="text-body mt-2">{description}</p>}

      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="bg-surface text-muted-foreground border-border rounded-control border px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </a>
  );
}

export default function Section6() {
  return (
    <section className="section-padding">
      <div className="content-container">
        <div className="mb-10 max-w-2xl lg:mb-14">
          <h2 className="heading-lg text-balance">Featured Expertise. Proven Results.</h2>
          <p className="text-lead mt-3">
            Every engagement begins with deep discovery and ends with measurable business impact.
          </p>
        </div>

        <div className="grid w-full gap-x-5 gap-y-12 md:grid-cols-3 lg:gap-x-8">
          {PROJECTS.map((project) => (
            <NotchedProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
