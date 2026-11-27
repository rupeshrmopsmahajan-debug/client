// import { MoveRight } from 'lucide-react';

// export const Casestudy5 = ({ featuredCasestudy, casestudies }) => {
//   return (
//     <section className="section-padding">
//       <div className="content-container mx-auto">
//         <div className="border-border rounded-2xl border">
//           <a
//             href={featuredCasestudy.link || '#'}
//             className="group hover:bg-primary/5 grid gap-4 overflow-hidden px-6 transition-colors duration-500 ease-out lg:grid-cols-2 xl:px-28"
//           >
//             <div className="flex flex-col justify-between gap-4 pt-8 md:pt-16 lg:pb-16">
//               <div className="flex items-center gap-2 text-2xl font-medium">
//                 <img src={featuredCasestudy.logo} alt="logo" className="h-9" />
//               </div>
//               <div>
//                 <span className="text-muted-foreground text-xs sm:text-sm">{featuredCasestudy.tags}</span>
//                 <h2 className="mt-4 mb-5 text-2xl font-semibold text-balance sm:text-3xl sm:leading-10">
//                   {featuredCasestudy.title}
//                   <span className="text-primary/50 group-hover:text-primary/70 font-medium transition-colors duration-500 ease-out">
//                     {' '}
//                     {featuredCasestudy.subtitle}
//                   </span>
//                 </h2>
//                 <div className="flex items-center gap-2 font-medium">
//                   Read case study
//                   <MoveRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
//                 </div>
//               </div>
//             </div>
//             <div className="relative isolate py-16">
//               <div className="border-border bg-background relative isolate h-full border p-2">
//                 <div className="h-full overflow-hidden">
//                   <img
//                     src={featuredCasestudy.image}
//                     alt="placeholder"
//                     className="aspect-14/9 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
//                   />
//                 </div>
//               </div>
//             </div>
//           </a>
//           <div className="border-border flex border-t">
//             <div className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] bg-size-[10px_10px] opacity-15 xl:block"></div>
//             <div className="grid lg:grid-cols-2">
//               {casestudies.map((item, idx) => (
//                 <a
//                   key={item.company}
//                   href={item.link || '#'}
//                   className={`group border-border bg-background hover:bg-primary/10 flex flex-col justify-between gap-12 px-6 py-8 transition-colors duration-500 ease-out md:py-16 lg:pb-16 xl:gap-16 ${
//                     idx === 0 ? 'xl:border-l xl:pl-8' : 'border-t lg:border-t-0 lg:border-l xl:border-r xl:pl-8'
//                   }`}
//                 >
//                   <div className="flex items-center gap-2 text-2xl font-medium">
//                     <img src={item.logo} alt="logo" className="h-9" />
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground text-xs sm:text-sm">{item.tags}</span>
//                     <h2 className="mt-4 mb-5 text-2xl font-semibold text-balance sm:text-3xl sm:leading-10">
//                       {item.title}
//                       <span className="text-primary/50 group-hover:text-primary/70 font-medium transition-colors duration-500 ease-out">
//                         {' '}
//                         {item.subtitle}
//                       </span>
//                     </h2>
//                     <div className="flex items-center gap-2 font-medium">
//                       Read case study
//                       <MoveRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
//                     </div>
//                   </div>
//                 </a>
//               ))}
//             </div>
//             <div className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] bg-size-[10px_10px] opacity-15 xl:block"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default function Section11() {
//   return (
//     <Casestudy5
//       featuredCasestudy={{
//         logo: '/propertylogos/cxotechhub.svg',
//         tags: 'ARTIFICIAL INTELLIGENCE / ENTERPRISE SOLUTIONS',
//         title: 'Workflow Automation for the Digital Age.',
//         subtitle: 'How to automate your workflow with AI.',
//         image: '/home/carlos-gil-NujX4F9S_mo-unsplash.jpg',
//         link: '#',
//       }}
//       casestudies={[
//         {
//           logo: '/propertylogos/datacenterallianz.svg',
//           tags: 'DATA MIGRATION / SOFTWARE SOLUTIONS',
//           title: 'Enhance data migration with AI.',
//           subtitle: 'A data migration platform toward a data-driven future.',
//           image: '',
//           link: '#',
//         },
//         {
//           logo: '/propertylogos/digitaltechnologi.svg',
//           tags: 'ARTIFICIAL INTELLIGENCE / DATA SOLUTIONS',
//           title: 'Strategic AI for a future-proof business.',
//           subtitle: 'Mastering AI for more efficient operations.',
//           image: '',
//           link: '#',
//         },
//       ]}
//     />
//   );
// }
import { MoveRight } from 'lucide-react';

export const Casestudy5 = ({ featuredCasestudy, casestudies = [] }) => {
  return (
    <section className="section-padding">
      <div className="content-container">
        <div className="border-border bg-surface overflow-hidden rounded-2xl border">
          {/* Featured Case Study */}
          <a
            href={featuredCasestudy.link || '#'}
            className="group hover:bg-primary/5 focus-visible:ring-primary grid gap-8 px-6 transition-colors duration-500 ease-out focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset lg:grid-cols-2 lg:gap-12 xl:px-28"
          >
            <div className="flex flex-col justify-between gap-6 pt-8 md:pt-14 lg:pb-14">
              <div className="flex items-center gap-3">
                <img
                  src={featuredCasestudy.logo}
                  alt={featuredCasestudy.company || featuredCasestudy.title}
                  className="h-9 w-auto object-contain"
                />
              </div>

              <div>
                <span className="text-muted text-xs font-medium tracking-wider uppercase sm:text-sm">
                  {featuredCasestudy.tags}
                </span>
                <h2 className="heading-lg text-foreground mt-3 mb-5 text-balance">
                  {featuredCasestudy.title}
                  <span className="text-muted group-hover:text-foreground/80 font-medium transition-colors duration-500 ease-out">
                    {' '}
                    {featuredCasestudy.subtitle}
                  </span>
                </h2>
                <div className="panel-cta">
                  <span>Read case study</span>
                  <span className="panel-cta-icon">
                    <MoveRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>

            <div className="relative isolate pb-8 lg:py-14">
              <div className="border-border bg-background relative isolate h-full rounded-2xl duration-500 group-hover:shadow-md">
                <div className="h-full overflow-hidden rounded-xl">
                  <img
                    src={featuredCasestudy.image}
                    alt={featuredCasestudy.title}
                    className="aspect-14/9 h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </a>

          {/* Secondary Case Studies */}
          <div className="border-border flex border-t">
            <div
              aria-hidden="true"
              className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted)_1px,transparent_1px)] bg-size-[10px_10px] opacity-20 xl:block"
            />

            <div className="grid flex-1 lg:grid-cols-2">
              {casestudies.map((item, idx) => (
                <a
                  key={item.company || item.title || idx}
                  href={item.link || '#'}
                  className={`group border-border bg-background hover:bg-primary/5 focus-visible:ring-primary flex flex-col justify-between gap-12 px-6 py-8 transition-colors duration-500 ease-out focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset md:py-14 xl:gap-16 ${
                    idx === 0 ? 'xl:border-l xl:pl-8' : 'border-t lg:border-t-0 lg:border-l xl:border-r xl:pl-8'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={item.logo} alt={item.company || item.title} className="h-9 w-auto object-contain" />
                  </div>

                  <div>
                    <span className="text-muted text-xs font-medium tracking-wider uppercase sm:text-sm">
                      {item.tags}
                    </span>
                    <h2 className="heading-lg text-foreground mt-3 mb-5 text-balance">
                      {item.title}
                      <span className="text-muted group-hover:text-foreground/80 font-medium transition-colors duration-500 ease-out">
                        {' '}
                        {item.subtitle}
                      </span>
                    </h2>
                    <div className="panel-cta">
                      <span>Read case study</span>
                      <span className="panel-cta-icon">
                        <MoveRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="hidden w-28 shrink-0 bg-[radial-gradient(var(--muted)_1px,transparent_1px)] bg-size-[10px_10px] opacity-20 xl:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Section11() {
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
