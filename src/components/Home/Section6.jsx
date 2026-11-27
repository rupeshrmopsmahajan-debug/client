import { ArrowUpRight } from 'lucide-react';

const DISC = 64;
const BLOCK = 80;
const FILLET = 28;
const SURFACE = 'var(--color-background)';

const IMAGES = [
  'https://cdn.21st.dev/assets/mirror/c5/c5c57791868384517fc58d770bd31ef697db8f20d82c2472fcdfbca4746cd9c9.jpg',
  'https://cdn.21st.dev/assets/mirror/41/419cedf31b174aecd64085fa834ce51a307f65ab5245408c5fe988c3f8c42eb5.jpg',
  'https://cdn.21st.dev/assets/mirror/da/da6e06827db10c0af8f419f8eca7041264c487235b31f8302cced094c16e657a.jpg',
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

export default function Section6() {
  return (
    <section className="section-padding">
      <div className="content-container">
        <div className="mb-10 max-w-2xl lg:mb-14">
          <h2 className="heading-lg">Featured Expertise. Proven Results.</h2>
          <p className="text-muted mt-3 text-base leading-relaxed sm:text-lg">
            Every engagement begins with deep discovery and ends with measurable business impact.
          </p>
        </div>

        <div className="grid w-full gap-x-5 gap-y-12 min-[700px]:grid-cols-3 lg:gap-x-8">
          {PROJECTS.map((project) => (
            <NotchedProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function NotchedProjectCard({ href, title, description, image, imageAlt = '', badge, tags = [] }) {
  return (
    <a
      href={href}
      className="group focus-visible:ring-primary focus-visible:ring-offset-background flex flex-col rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
    >
      <div className="relative">
        {/* Cover */}
        <div className="bg-surface border-border relative aspect-4/3 overflow-hidden rounded-xl border">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter,scale] duration-500 group-hover:scale-[1.04]  motion-reduce:transition-none"
          />

{/* group-hover:grayscale-0 group-focus-visible:grayscale-0 */}

          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
              <span className="rounded-full border border-white/40 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {badge}
              </span>
            </div>
          )}
        </div>

        {/* Notch cutout */}
        <div
          aria-hidden
          className="absolute right-0 bottom-0"
          style={{ width: BLOCK, height: BLOCK, borderTopLeftRadius: BLOCK - DISC / 2, background: SURFACE }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${SURFACE} ${FILLET}px)`,
            }}
          />
        ))}

        {/* Arrow disc */}
        <span
          aria-hidden
          style={{ width: DISC, height: DISC }}
          className="bg-surface text-foreground border-border group-hover:border-primary group-hover:bg-primary absolute right-0 bottom-0 flex items-center justify-center rounded-full border transition-[background-color,border-color,color,scale] duration-300 group-hover:scale-105 group-hover:text-white motion-reduce:transition-none"
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <h3 className="heading-md mt-5 text-2xl">{title}</h3>
      {description && <p className="text-muted mt-2 text-sm leading-relaxed">{description}</p>}

      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="bg-surface text-muted border-border rounded-md border px-2 py-1 text-[10px] font-semibold tracking-wider uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </a>
  );
}
