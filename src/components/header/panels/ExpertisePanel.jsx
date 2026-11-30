const columns = [
  {
    title: 'Sales',
    links: [
      { label: 'CRM', href: '#' },
      { label: 'Estimating Software', href: '#' },
      { label: 'Cost Catalog & Templates', href: '#' },
      { label: 'Bid Requests', href: '#' },
      { label: 'Client Dashboard', href: '#' },
      { label: 'Magic Link form', href: '#' },
    ],
  },
  {
    title: 'Projects',
    links: [
      { label: 'Materials selection', href: '#' },
      { label: 'Bill of Materials', href: '#' },
      { label: 'Change Orders', href: '#' },
      { label: 'Files & Documents', href: '#' },
      { label: 'Construction Reports', href: '#' },
    ],
  },
  {
    title: 'Finances',
    links: [
      { label: 'Invoices', href: '#' },
      { label: 'Expense Management', href: '#' },
      { label: 'Purchase Orders & Bills', href: '#' },
      { label: 'Budget', href: '#' },
      { label: 'QuickBooks integration', href: '#' },
    ],
  },
  {
    title: 'Crews',
    links: [
      { label: 'Mobile App', href: '#' },
      { label: 'Scheduling', href: '#' },
      { label: 'To-Dos', href: '#' },
      { label: 'Timesheets', href: '#' },
      { label: 'Daily Logs', href: '#' },
      { label: 'Users & Permissions', href: '#' },
    ],
  },
];

export default function ExpertisePanel() {
  return (
    <div className="grid gap-8 @5xl:grid-cols-[1fr_300px] @5xl:gap-10">
      {/* Link columns */}
      <div className="flex flex-col justify-between gap-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 @xl:grid-cols-2 @5xl:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="panel-eyebrow">{col.title}</h3>
              <ul className="space-y-0.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="panel-item group">
                      <span className="panel-title">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-border flex flex-wrap gap-3 border-t pt-6">
          <a href="#" className="btn btn-outline">
            Browse all features
          </a>
          <a href="#" className="btn btn-ghost">
            What we’re building next?
          </a>
        </div>
      </div>

      {/* Feature card */}
      <a href="#" className="panel-media group">
        <img src="/header/young-entrepreneur-laptop-mobile-768x768.jpg" alt="" className="panel-media-img" />
        <span aria-hidden="true" className="panel-media-overlay" />

        <p className="panel-media-title">Billdr Secures $3.2M to Power the AI Future of Construction</p>
        <span className="btn btn-primary mt-4 w-full rounded-full">Try it out</span>
      </a>
    </div>
  );
}
