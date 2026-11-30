import LinkButton from '../../miniComponents/LinkButton';

export const Casestudy5 = ({ featuredCasestudy, casestudies = [] }) => {
  if (!featuredCasestudy) return null;

  return (
    <section className="section-padding">
      <div className="content-container rounded-card">
        <div className="overflow-hidden">
          {/* Featured Case Study */}
          <a
            href={featuredCasestudy.link || '#'}
            className="group focus-visible:ring-primary grid gap-8 transition-colors duration-300 ease-out focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset motion-reduce:transition-none lg:grid-cols-2 lg:gap-12"
          >
            <div className="flex flex-col justify-between gap-8 pt-8 md:pt-14 lg:pb-14">
              {featuredCasestudy.logo && (
                <div className="flex items-center gap-3">
                  <img
                    src={featuredCasestudy.logo}
                    alt={featuredCasestudy.company || featuredCasestudy.title}
                    className="h-9 w-auto object-contain"
                  />
                </div>
              )}

              <div>
                {featuredCasestudy.tags && <span className="panel-eyebrow mb-3 block">{featuredCasestudy.tags}</span>}
                <h2 className="heading-lg text-foreground mb-5 text-balance">
                  {featuredCasestudy.title}
                  {featuredCasestudy.subtitle && (
                    <span className="text-muted-foreground group-hover:text-foreground/80 font-medium transition-colors duration-300 ease-out motion-reduce:transition-none">
                      {' '}
                      {featuredCasestudy.subtitle}
                    </span>
                  )}
                </h2>
                {/* <div className="panel-cta">
                  <span>Read case study</span>
                  <span className="panel-cta-icon">
                    <MoveRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div> */}

                <LinkButton
                  btnText="Read case study"
                  mobileText="Read case study"
                  href="#"
                  textColor="currentColor"
                  hoverColor="#D74A7E"
                  compact={false}
                  disableNavigation
                />
              </div>
            </div>

            <div className="relative isolate pb-8 lg:py-14">
              <div className="border-border rounded-card relative isolate h-full border transition-shadow duration-300 ease-out motion-reduce:transition-none">
                <div className="rounded-item h-full overflow-hidden">
                  <img
                    src={featuredCasestudy.image}
                    alt={featuredCasestudy.title}
                    className="aspect-14/9 h-full w-full object-cover transition-transform duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </div>
              </div>
            </div>
          </a>

          {casestudies.length > 0 && (
            <div className="border-border flex border-t">
              <div
                aria-hidden="true"
                className="hidden w-18 shrink-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[12px_12px] xl:block"
              />

              <div className="divide-border border-border grid flex-1 divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0 xl:border-x">
                {casestudies.map((item, idx) => (
                  <a
                    key={item.company || item.title || idx}
                    href={item.link || '#'}
                    className="group bg-background hover:bg-primary/3 focus-visible:ring-primary flex flex-col justify-between gap-10 px-6 py-8 transition-colors duration-300 ease-out focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset motion-reduce:transition-none md:py-14 xl:gap-14 xl:px-8"
                  >
                    {item.logo && (
                      <div className="flex items-center gap-3">
                        <img src={item.logo} alt={item.company || item.title} className="h-8 w-auto object-contain" />
                      </div>
                    )}

                    <div>
                      {item.tags && <span className="panel-eyebrow mb-3 block">{item.tags}</span>}
                      <h3 className="text-foreground mb-5 text-xl leading-snug font-semibold tracking-tight text-balance md:text-2xl">
                        {item.title}
                        {item.subtitle && (
                          <span className="text-muted-foreground group-hover:text-foreground/80 font-medium transition-colors duration-300 ease-out motion-reduce:transition-none">
                            {' '}
                            {item.subtitle}
                          </span>
                        )}
                      </h3>
                      {/* <div className="panel-cta">
                        <span>Read case study</span>
                        <span className="panel-cta-icon">
                          <MoveRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </div> */}
                      <LinkButton
                  btnText="Read case study"
                  mobileText="Read case study"
                  href="#"
                  textColor="currentColor"
                  hoverColor="#D74A7E"
                  compact={false}
                  disableNavigation
                />
                    </div>
                  </a>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="hidden w-18 shrink-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[12px_12px] xl:block"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default function Section10() {
  return (
    <Casestudy5
      featuredCasestudy={{
        logo: '/propertylogos/cxotechhub.svg',
        tags: 'ARTIFICIAL INTELLIGENCE / ENTERPRISE SOLUTIONS',
        title: 'Workflow Automation for the Digital Age.',
        subtitle: 'How to automate your workflow with AI.',
        image: '/home/carlos-gil-NujX4F9S_mo-unsplash.jpg',
        link: '#',
      }}
      casestudies={[
        {
          logo: '/propertylogos/datacenterallianz.svg',
          tags: 'DATA MIGRATION / SOFTWARE SOLUTIONS',
          title: 'Enhance data migration with AI.',
          subtitle: 'A data migration platform toward a data-driven future.',
          image: '',
          link: '#',
        },
        {
          logo: '/propertylogos/digitaltechnologi.svg',
          tags: 'ARTIFICIAL INTELLIGENCE / DATA SOLUTIONS',
          title: 'Strategic AI for a future-proof business.',
          subtitle: 'Mastering AI for more efficient operations.',
          image: '',
          link: '#',
        },
      ]}
    />
  );
}
