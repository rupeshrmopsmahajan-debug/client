import { ChevronRight, ArrowUpRight } from 'lucide-react';

const explore = [
  { label: 'Webinars', desc: 'Sessions with Tabs and industry experts', href: '#' },
  { label: 'Blog', desc: 'News and insights from our team', href: '#' },
  { label: 'Videos', desc: 'Watch Tabs in action', href: '#' },
  { label: 'Guides', desc: 'Explore our comprehensive guides', href: '#' },
  { label: 'Docs', desc: 'Learn how to get started with Tabs', href: '#', external: true },
];

const updates = [
  {
    title: 'Monthly Product Releases',
    desc: 'The latest updates from Tabs',
    href: '#',
    image: '/header/Modern Gradient Shopping Banner.png',
  },
  {
    title: 'Release Notes',
    desc: 'Keep up with Tabs’ latest product news',
    href: '#',
    image: '/header/Cheerful Double Thumbs-Up Pink Banner.png',
  },
];

function ExploreLink({ label, desc, href, external }) {
  return (
    <a href={href} className="panel-item group" {...(external && { target: '_blank', rel: 'noreferrer' })}>
      <span className="min-w-0">
        <span className="panel-title flex items-center gap-1.5">
          {label}
          {external && (
            <ArrowUpRight className="text-muted group-hover:text-foreground size-3 transition-all duration-200 group-hover:-translate-y-0.5" />
          )}
        </span>
        <span className="panel-desc">{desc}</span>
      </span>
    </a>
  );
}

function UpdateCard({ title, desc, href, image }) {
  return (
    <a
      href={href}
      className="panel-media group from-primary to-secondary min-h-40 bg-linear-to-br hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/20"
    >
      <img src={image} alt="" className="panel-media-img" />
      <span aria-hidden="true" className="panel-media-overlay" />

      <p className="panel-media-title text-base">{title}</p>
      <p className="mt-1 text-sm text-white/80">{desc}</p>
      <span className="mt-4 flex w-fit items-center gap-2 text-sm font-medium text-white">
        <span className="flex size-5 items-center justify-center rounded-full bg-white/90 text-slate-900 transition-transform duration-200 ease-out group-hover:translate-x-1">
          <ChevronRight className="size-3" />
        </span>
        Read more
      </span>
    </a>
  );
}

export default function ImpactPanel() {
  return (
    <div className="grid gap-8 @3xl:grid-cols-2 @5xl:grid-cols-[280px_1fr_380px] @5xl:gap-12">
      {/* Featured resource */}
      <a href="#" className="panel-card group p-6">
        <div className="bg-background flex h-44 items-center justify-center overflow-hidden rounded-xl">
          <img
            src="/header/images-removebg-preview.png"
            alt=""
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <p className="panel-card-title mt-5">Resource Center</p>
        <p className="panel-card-desc">Learn how modern, intelligent billing works</p>

        <span className="panel-cta mt-4">
          <span className="panel-cta-icon">
            <ChevronRight className="size-3" />
          </span>
          Explore resources
        </span>
      </a>

      {/* Explore links */}
      <div>
        <h3 className="panel-eyebrow">Explore</h3>
        <ul className="space-y-0.5">
          {explore.map((item) => (
            <li key={item.label}>
              <ExploreLink {...item} />
            </li>
          ))}
        </ul>
      </div>

      {/* Update cards */}
      <div className="grid gap-3 @3xl:col-span-2 @3xl:grid-cols-2 @5xl:col-span-1 @5xl:grid-cols-1">
        {updates.map((card) => (
          <UpdateCard key={card.title} {...card} />
        ))}
      </div>
    </div>
  );
}
