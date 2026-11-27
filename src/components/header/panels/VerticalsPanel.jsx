import { CreditCard, CalendarCheck, BarChart3, FileText, Banknote, ChevronRight } from 'lucide-react';

const products = [
  { label: 'Billing', desc: 'Send invoices automatically from contracts', icon: CreditCard, href: '#' },
  { label: 'Collections', desc: 'Slash DSO with faster collections', icon: CalendarCheck, href: '#' },
  {
    label: 'Revenue Recognition',
    desc: 'Stay compliant across complex and changing revenue models',
    icon: BarChart3,
    href: '#',
  },
  { label: 'Reporting', desc: 'Turn clarity into smarter decisions', icon: FileText, href: '#' },
  { label: 'Payments', desc: 'Embedded payments built into your revenue platform', icon: Banknote, href: '#' },
];

const platform = [
  { label: 'Tabs AI OS for Revenue', desc: 'Run any revenue model with AI at the core', href: '#' },
  { label: 'AI Agents', desc: 'Extend your team with always-learning AI', href: '#' },
  { label: 'Integrations', desc: 'Save time and avoid errors with an integrated finance stack', href: '#' },
  { label: 'Developer Tools', desc: 'Build on Tabs with our API and MCP', href: '#' },
];

const cards = [
  {
    title: 'Monthly Product Releases',
    desc: 'The latest updates from Tabs',
    image: '/header/blog-image-2026-b2b-copy.webp',
    href: '#',
  },
  {
    title: 'Release Notes',
    desc: 'Keep up with Tabs’ latest product news',
    image: '/header/Strategdy.webp',
    href: '#',
  },
];

function ProductLink({ label, desc, icon: Icon, href }) {
  return (
    <a href={href} className="panel-item group">
      <span className="panel-icon">
        <Icon className="size-4.5" strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="panel-title">{label}</span>
        <span className="panel-desc">{desc}</span>
      </span>
    </a>
  );
}

function PlatformLink({ label, desc, href }) {
  return (
    <a href={href} className="panel-item group">
      <span className="min-w-0">
        <span className="panel-title">{label}</span>
        <span className="panel-desc">{desc}</span>
      </span>
    </a>
  );
}

function PromoCard({ title, desc, image, href }) {
  return (
    <a href={href} className="panel-card group">
      <div className="px-4 py-3.5">
        <p className="text-foreground text-sm leading-tight font-medium">{title}</p>
        <p className="text-muted mt-1 text-xs leading-snug">{desc}</p>
      </div>
      <div className="bg-background h-36 overflow-hidden">
        <img
          src={image}
          alt=""
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    </a>
  );
}

export default function VerticalsPanel() {
  return (
    <div className="grid gap-8 @5xl:grid-cols-[1fr_1fr_340px] @5xl:gap-10">
      {/* Left: products + platform + guide */}
      <div className="flex flex-col @5xl:col-span-2">
        <div className="grid gap-8 @xl:grid-cols-2">
          <div>
            <h3 className="panel-eyebrow">Products</h3>
            <ul className="space-y-0.5">
              {products.map((item) => (
                <li key={item.label}>
                  <ProductLink {...item} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="panel-eyebrow">Platform</h3>
            <ul className="space-y-0.5">
              {platform.map((item) => (
                <li key={item.label}>
                  <PlatformLink {...item} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Guide strip */}
        <a
          href="#"
          className="group border-border bg-surface hover:bg-foreground/5 focus-visible:ring-primary mt-8 flex flex-col gap-3 rounded-xl border px-5 py-4 transition-colors duration-200 ease-out focus-visible:ring-2 focus-visible:outline-none @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-4"
        >
          <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="panel-eyebrow mb-0">Guide</span>
            <span className="text-foreground text-sm font-medium">What is Revenue Automation?</span>
          </span>
          <span className="panel-cta">
            <span className="panel-cta-icon">
              <ChevronRight className="size-3" />
            </span>
            Read more
          </span>
        </a>
      </div>

      {/* Right: promo cards */}
      <div className="grid gap-4 @xl:grid-cols-2 @5xl:grid-cols-1">
        {cards.map((card) => (
          <PromoCard key={card.title} {...card} />
        ))}
      </div>
    </div>
  );
}
