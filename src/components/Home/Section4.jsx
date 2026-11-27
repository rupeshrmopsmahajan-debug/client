import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  'https://cdn.21st.dev/assets/mirror/c5/c5c57791868384517fc58d770bd31ef697db8f20d82c2472fcdfbca4746cd9c9.jpg',
  'https://cdn.21st.dev/assets/mirror/41/419cedf31b174aecd64085fa834ce51a307f65ab5245408c5fe988c3f8c42eb5.jpg',
  'https://cdn.21st.dev/assets/mirror/da/da6e06827db10c0af8f419f8eca7041264c487235b31f8302cced094c16e657a.jpg',
];

const ITEMS = [
  {
    eyebrow: 'Methodology',
    heading: 'Paid Social Optimization',
    paragraph: 'Targeting, creative and spend tuned continuously, so every campaign reaches the accounts that matter.',
    list: ['Account-level audience targeting', 'Creative testing at scale', 'Budget shifted to what converts'],
    link: { href: '#paid-social-optimization', text: 'Learn more' },
    image: IMAGES[0],
  },
  {
    eyebrow: 'Methodology',
    heading: 'Webinar Acceleration',
    paragraph:
      'From promotion to follow-up, we fill the room with the right audience and turn attendance into pipeline.',
    list: ['Targeted registrations', 'Live event support', 'Post-event lead follow-up'],
    link: { href: '#webinar-acceleration', text: 'Learn more' },
    image: IMAGES[1],
  },
  {
    eyebrow: 'Methodology',
    heading: 'In-Market MQL Conversion',
    paragraph: 'Identify buyers actively researching your category and move them from interest to sales-ready.',
    list: ['Intent-based prioritization', 'Nurture built around buying stage', 'Clear handoff to sales'],
    link: { href: '#in-market-mql-conversion', text: 'Learn more' },
    image: IMAGES[2],
  },
  {
    eyebrow: 'Methodology',
    heading: 'ABM Account Expansion',
    paragraph: 'Grow inside the accounts you already have by reaching the wider buying group, not just one contact.',
    list: ['Buying-group mapping', 'Coordinated multi-channel outreach', 'Account-level reporting'],
    link: { href: '#abm-account-expansion', text: 'Learn more' },
    image: IMAGES[0],
  },
];

const ENTER_Y = 2;
const EXIT_Y = -2;
const CONTENT_DURATION = 0.9;
const CONTENT_DELAY = 0.35;
const STEP_GAP = 2;
const IMAGE_SCALE = { initial: 1.5, active: 1.2, exit: 1 };

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

function StickyContent({ item }) {
  const { eyebrow, heading, paragraph, list = [], link } = item;

  return (
    <div className="flex h-full w-full flex-col justify-center">
      {eyebrow && <p className="text-primary mb-4 text-xs font-semibold tracking-[0.16em] uppercase">{eyebrow}</p>}

      <h2 className="heading-lg mb-4">{heading}</h2>

      {paragraph && <p className="text-muted mb-6 max-w-prose text-sm leading-relaxed sm:text-base">{paragraph}</p>}

      {list.length > 0 && (
        <ul className="mb-8 flex flex-col gap-2.5">
          {list.map((text) => (
            <li key={text} className="flex items-center gap-2.5 text-sm sm:text-base">
              <span aria-hidden="true" className="bg-primary size-1.5 flex-none rounded-full" />
              {text}
            </li>
          ))}
        </ul>
      )}

      {link?.href && (
        <a href={link.href} className="btn btn-outline group">
          {link.text}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </a>
      )}
    </div>
  );
}

export default function Section4({ items = ITEMS }) {
  const sectionRef = useRef(null);
  const contentRefs = useRef([]);
  const imageRefs = useRef([]);
  const n = items.length;

  useLayoutEffect(() => {
    if (!sectionRef.current || !n) return;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const contents = contentRefs.current;
      const images = imageRefs.current;

      contents.forEach((el, i) => {
        gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : ENTER_Y, zIndex: n - i });
      });

      images.forEach((el, i) => {
        gsap.set(el, {
          autoAlpha: reduced ? (i === 0 ? 1 : 0) : 1,
          zIndex: n - i,
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: reduced ? 1 : i === 0 ? IMAGE_SCALE.active : IMAGE_SCALE.initial,
          transformOrigin: 'center center',
        });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          snap:
            n > 1
              ? {
                  snapTo: Array.from({ length: n }, (_, i) => i / (n - 1)),
                  duration: { min: 0.2, max: 0.5 },
                  ease: 'power2.inOut',
                  inertia: false,
                }
              : false,
        },
      });

      for (let i = 0; i < n - 1; i++) {
        const start = i * STEP_GAP;
        const nextStart = start + CONTENT_DURATION + CONTENT_DELAY;

        timeline
          .to(contents[i], { autoAlpha: 0, yPercent: EXIT_Y, duration: CONTENT_DURATION, ease: 'power2.inOut' }, start)
          .fromTo(
            contents[i + 1],
            { autoAlpha: 0, yPercent: ENTER_Y },
            { autoAlpha: 1, yPercent: 0, duration: CONTENT_DURATION, ease: 'power2.inOut' },
            nextStart
          )
          .to(
            images[i],
            reduced
              ? { autoAlpha: 0, duration: STEP_GAP, ease: 'none' }
              : { clipPath: 'inset(0% 0% 100% 0%)', scale: IMAGE_SCALE.exit, duration: STEP_GAP, ease: 'none' },
            start
          )
          .to(
            images[i + 1],
            reduced
              ? { autoAlpha: 1, duration: STEP_GAP, ease: 'none' }
              : { scale: IMAGE_SCALE.active, duration: STEP_GAP, ease: 'none' },
            start
          );
      }

      timeline.duration(Math.max(1, (n - 1) * STEP_GAP));
    }, sectionRef);

    return () => ctx.revert();
  }, [n]);

  if (!n) return null;

  return (
    <section
      ref={sectionRef}
      className="bg-background text-foreground relative w-full"
      style={{ height: `${n * 100}vh` }}
    >
      <div className="content-container sticky top-0 flex h-screen flex-col-reverse items-center justify-center gap-6 py-6 lg:flex-row lg:justify-between lg:gap-12 lg:py-0">
        {/* Text column */}
        <div className="relative h-[48vh] min-h-70 w-full lg:h-[68vh] lg:max-h-160 lg:w-[44%]">
          {items.map((item, i) => (
            <div
              key={item.heading}
              ref={(el) => {
                contentRefs.current[i] = el;
              }}
              className="absolute inset-0 opacity-0"
            >
              <StickyContent item={item} />
            </div>
          ))}
        </div>

        {/* Image column */}
        <div className="bg-surface border-border relative h-[36vh] max-h-85 min-h-55 w-full overflow-hidden rounded-xl border lg:h-[88vh] lg:max-h-160 lg:w-[52%]">
          {items.map((item, i) => (
            <div
              key={item.heading}
              ref={(el) => {
                imageRefs.current[i] = el;
              }}
              className="absolute inset-0 opacity-0"
            >
              <img
                src={item.image}
                alt={item.imageAlt ?? ''}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
