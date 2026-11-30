// import { motion } from 'motion/react';

// const testimonials = [
//   {
//     name: 'Sarah Mitchell',
//     handle: 'Product Designer',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: '/home/ParallaxSection-2.jpeg',
//   },
//   {
//     name: 'David Chen',
//     handle: 'Frontend Developer',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/5e/5e2959ec60419c0dd90c7c1d6fe2b50a6334b5495d180131742fef8c8cb7643a.jpg',
//   },
//   {
//     name: 'Maria Santos',
//     handle: 'Creative Director',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/cf/cf87875707a408c5a445fb287cb40c8121b468996f931f864892253eeebcc4e6.jpg',
//   },
//   {
//     name: 'James Anderson',
//     handle: 'Full Stack Engineer',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/6c/6c800a5869718c11e3e0ffd4465b52c996b0e96e9dbfcb8c379fa1f34fa5d9d2.jpg',
//   },
//   {
//     name: 'Priya Sharma',
//     handle: 'UI/UX Designer',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/95/95c08556a36889c260285b5b464643aa0f5ee6e77b741834d4202d823213b6b2.jpg',
//   },
//   {
//     name: 'Alex Turner',
//     handle: 'Tech Lead',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/0a/0a4f9dc6307f3ff1e1e77f5d08e5194239e64f808c54ec8c406b53cf9833cbaa.jpg',
//   },
//   {
//     name: 'Emma Williams',
//     handle: 'Startup Founder',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/e1/e1dd5aa9669d0b229fc3827746852fb3c9c765d3ef5f7e9b432aec4d4f454cb2.jpg',
//   },
//   {
//     name: 'Ryan Martinez',
//     handle: 'Software Architect',
//     description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
//     image: 'https://cdn.21st.dev/assets/mirror/5b/5b76c36638841a20cf6880b7183962127f909bd6d612a682f8b11e4049b68add.jpg',
//   },
// ];

// function TestimonialCard({ item }) {
//   return (
//     <article className="border-border hover:bg-primary/5 flex w-70 shrink-0 cursor-pointer justify-between gap-2 rounded-xl p-6 transition-all duration-500 ease-out sm:w-90">
//       <img
//         src={item.image}
//         alt={item.name}
//         loading="lazy"
//         className="border-border h-10 w-10 shrink-0 rounded-full border object-cover"
//       />
//       <div>
//         <div className="flex items-center gap-6">
//           <p className="text-foreground text-md truncate font-semibold">{item.name}</p>
//           <p className="text-muted truncate text-xs">{item.handle}</p>
//         </div>
//         <p className="text-foreground/90 text-sm leading-relaxed sm:text-base">{item.description}</p>
//       </div>
//     </article>
//   );
// }

// function MarqueeRow({ items, direction = 'left', duration = 40 }) {
//   const loopItems = [...items, ...items];
//   const animationName = direction === 'right' ? 'testimonial-right' : 'testimonial-left';

//   return (
//     <div
//       className="group/row relative w-full overflow-hidden py-2"
//       style={{
//         WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
//         maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
//       }}
//     >
//       <style>{`
//         @keyframes testimonial-left {
//           0% { transform: translateX(0%); }
//           100% { transform: translateX(-50%); }
//         }
//         @keyframes testimonial-right {
//           0% { transform: translateX(-50%); }
//           100% { transform: translateX(0%); }
//         }
//       `}</style>

//       <div
//         className="flex w-max gap-5 group-hover/row:[animation-play-state:paused]"
//         style={{
//           animation: `${animationName} ${duration}s linear infinite`,
//         }}
//       >
//         {loopItems.map((item, idx) => (
//           <TestimonialCard key={`${direction}-${item.name}-${idx}`} item={item} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default function Section9() {
//   const midpoint = Math.ceil(testimonials.length / 2);
//   const rowOneItems = testimonials.slice(0, midpoint);
//   const rowTwoItems = testimonials.slice(midpoint);

//   return (
//     <section className="bg-background relative w-full overflow-hidden py-12">
//       <div className="relative z-10 flex w-full flex-col items-center">
//         <div className="content-container flex flex-col items-center gap-4 pb-8 text-center md:pb-12">
//           <h2 className="heading-lg md:heading-xl text-foreground max-w-4xl">Trusted by developers</h2>
//           <p className="text-muted subtitle max-w-2xl px-4">
//             See what developers and designers are saying about their experience building with our components.
//           </p>
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, delay: 0.65 }}
//           className="flex w-full flex-col"
//         >
//           <MarqueeRow items={rowOneItems} direction="left" duration={42} />
//           <MarqueeRow items={rowTwoItems} direction="right" duration={46} />
//         </motion.div>
//       </div>
//     </section>
//   );
// }
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    handle: 'Product Designer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: '/home/ParallaxSection-2.jpeg',
  },
  {
    name: 'David Chen',
    handle: 'Frontend Developer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/5e/5e2959ec60419c0dd90c7c1d6fe2b50a6334b5495d180131742fef8c8cb7643a.jpg',
  },
  {
    name: 'Maria Santos',
    handle: 'Creative Director',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/cf/cf87875707a408c5a445fb287cb40c8121b468996f931f864892253eeebcc4e6.jpg',
  },
  {
    name: 'James Anderson',
    handle: 'Full Stack Engineer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/6c/6c800a5869718c11e3e0ffd4465b52c996b0e96e9dbfcb8c379fa1f34fa5d9d2.jpg',
  },
  {
    name: 'Priya Sharma',
    handle: 'UI/UX Designer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/95/95c08556a36889c260285b5b464643aa0f5ee6e77b741834d4202d823213b6b2.jpg',
  },
  {
    name: 'Alex Turner',
    handle: 'Tech Lead',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/0a/0a4f9dc6307f3ff1e1e77f5d08e5194239e64f808c54ec8c406b53cf9833cbaa.jpg',
  },
  {
    name: 'Emma Williams',
    handle: 'Startup Founder',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/e1/e1dd5aa9669d0b229fc3827746852fb3c9c765d3ef5f7e9b432aec4d4f454cb2.jpg',
  },
  {
    name: 'Ryan Martinez',
    handle: 'Software Architect',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/5b/5b76c36638841a20cf6880b7183962127f909bd6d612a682f8b11e4049b68add.jpg',
  },
];

const FAQ_ITEMS = [
  {
    id: 'item-1',
    question: 'How long does shipping take?',
    answer:
      'Standard shipping takes 3-5 business days, depending on your location. Express shipping options are available at checkout for 1-2 business day delivery.',
  },
  {
    id: 'item-2',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. For enterprise customers, we also offer invoicing options.',
  },
  {
    id: 'item-3',
    question: 'Can I change or cancel my order?',
    answer:
      'You can modify or cancel your order within 1 hour of placing it. After this window, please contact our customer support team who will assist you with any changes.',
  },
  {
    id: 'item-4',
    question: 'Do you ship internationally?',
    answer:
      "Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days. Additional customs fees may apply depending on your country's import regulations.",
  },
  {
    id: 'item-5',
    question: 'What is your return policy?',
    answer:
      'We offer a 30-day return policy for most items. Products must be in original condition with tags attached. Some specialty items may have different return terms, which will be noted on the product page.',
  },
];

function TestimonialCard({ item }) {
  return (
    <article className="border-border bg-surface hover:border-primary/40 hover:bg-primary/3 rounded-card flex w-72 shrink-0 items-start gap-3.5 border p-5 transition-colors duration-300 ease-out motion-reduce:transition-none sm:w-96">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        decoding="async"
        className="border-border size-10 shrink-0 rounded-full border object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-foreground truncate text-sm font-semibold">{item.name}</p>
          <p className="text-muted-foreground shrink-0 truncate text-xs">{item.handle}</p>
        </div>
        <p className="text-body mt-1.5">{item.description}</p>
      </div>
    </article>
  );
}

function MarqueeRow({ items, reverse = false, duration = 40 }) {
  return (
    <div className="group/row relative flex w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-2">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={`animate-marquee flex shrink-0 gap-5 pr-5 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none ${
            reverse ? '[animation-direction:reverse]' : ''
          }`}
          style={{ animationDuration: `${duration}s` }}
        >
          {items.map((item, idx) => (
            <TestimonialCard key={`${copy}-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function CommunityAndFaqSection({
  testimonials = TESTIMONIALS,
  faqItems = FAQ_ITEMS,
  bannerImage = '/public/home/austin-distel-mpN7xjKQ_Ns-unsplash.jpg',
  supportHref = '#',
}) {
  const [openItem, setOpenItem] = useState(null);

  const midpoint = Math.ceil(testimonials.length / 2);
  const rowOneItems = testimonials.slice(0, midpoint);
  const rowTwoItems = testimonials.slice(midpoint);

  const toggleItem = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-background text-foreground">
      {/* Testimonials Marquee */}
      <section className="section-padding relative w-full overflow-hidden">
        <div className="relative z-10 flex w-full flex-col items-center">
          <div className="content-container flex flex-col items-center gap-4 pb-8 text-center md:pb-12">
            <h2 className="heading-xl text-foreground max-w-4xl">Trusted by developers</h2>
            <p className="text-lead max-w-2xl">
              See what developers and designers are saying about their experience building with our components.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex w-full flex-col gap-2"
          >
            <MarqueeRow items={rowOneItems} duration={42} />
            <MarqueeRow items={rowTwoItems} reverse duration={46} />
          </motion.div>
        </div>
      </section>

      {/* Parallax Banner */}
      <section
        className="relative z-0 h-[50vh] w-full overflow-hidden [clip-path:inset(0_0_0_0)] md:h-[70vh]"
        aria-label="Featured showcase banner"
      >
        <div className="pointer-events-none fixed inset-0 z-0">
          <img
            src={bannerImage}
            alt="Showcase banner"
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.3)_100%)]" />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="content-container">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="max-w-2xl lg:sticky lg:top-24 lg:col-span-5 lg:max-w-md">
              <h2 className="heading-lg text-foreground">Frequently Asked Questions</h2>
              <p className="text-lead mt-3 text-balance sm:mt-4">
                Discover quick and comprehensive answers to common questions about our platform, services, and features.
              </p>

              <p className="text-body mt-4 sm:mt-6">
                Can&apos;t find what you&apos;re looking for? Contact our{' '}
                <a
                  href={supportHref}
                  className="text-primary focus-visible:ring-primary rounded-sm font-medium underline-offset-4 transition-opacity hover:underline hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none"
                >
                  customer support team
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="w-full space-y-1">
                {faqItems.map((item) => {
                  const isOpen = openItem === item.id;
                  const buttonId = `faq-btn-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      className={`border-border rounded-item border-b border-dotted transition-colors duration-300 ease-in-out last:border-none motion-reduce:transition-none ${
                        isOpen ? 'bg-surface' : 'hover:bg-primary/[0.03]'
                      }`}
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="group text-foreground focus-visible:ring-primary rounded-item flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-base font-medium transition-colors duration-200 hover:opacity-85 focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none sm:px-5"
                        >
                          <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none">
                            {item.question}
                          </span>

                          <ChevronDown
                            aria-hidden="true"
                            className={`text-muted-foreground size-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                              isOpen ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p
                            className={`text-body px-4 pb-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none sm:px-5 ${
                              isOpen ? 'translate-y-0' : '-translate-y-1.5'
                            }`}
                          >
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
