import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  '/public/home/donn-strain-pdJ67ZGJnSI-unsplash.jpg',
  '/public/home/firmbee-com-jrh5lAq-mIs-unsplash.jpg',
  '/public/home/anthony-rosset-5r5554u-mHo-unsplash.jpg',
  '/public/home/jakob-owens-WUmb_eBrpjs-unsplash.jpg',
];

const defaultItems = [
  {
    heading: 'Designed for the everyday',
    paragraph:
      'Spaces where architecture, comfort and light work together, so the design supports how you actually live.',
    list: [
      'Open layouts with natural light',
      'Premium materials and finishes',
      'Considered, low-maintenance detailing',
    ],
    link: { href: '#', text: 'Explore' },
    image: IMAGES[0],
  },
  {
    heading: 'Placed where it counts',
    paragraph:
      'Connected to the routes and neighbourhoods that matter, close to work, transport and everyday amenities.',
    list: ['Near key urban corridors', 'Strong transport links', 'Surrounded by lifestyle hubs'],
    link: { href: '#', text: 'See locations' },
    image: IMAGES[1],
  },
  {
    heading: 'Built to hold value',
    paragraph: 'Engineered for durability and future-readiness, so the space keeps pace with a changing city.',
    list: ['High construction standards', 'Future-ready infrastructure', 'Long-term appreciation potential'],
    link: { href: '#', text: 'Investment' },
    image: IMAGES[2],
  },
  {
    heading: 'Finished with care',
    paragraph: 'From the amenities to the interiors, every layer is tuned for a calm, elevated day-to-day experience.',
    list: ['Considered lifestyle amenities', 'Well-resolved interiors', 'Community-minded shared spaces'],
    link: { href: '#', text: 'Amenities' },
    image: IMAGES[3],
  },
];

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

const getParagraphs = (item) => {
  if (Array.isArray(item.paragraphs)) return item.paragraphs;
  if (Array.isArray(item.paragraph)) return item.paragraph;
  return item.paragraph ? [item.paragraph] : [];
};

const getListItems = (item) => {
  if (Array.isArray(item.list)) return item.list;
  if (Array.isArray(item.listItems)) return item.listItems;
  return [];
};

const getLink = (item) => {
  if (item.link) return item.link;
  if (item.href) {
    return {
      href: item.href,
      text: item.linkText || item.cta || 'Learn more',
    };
  }
  return null;
};

const renderStickyContent = (item) => {
  const paragraphs = getParagraphs(item);
  const listItems = getListItems(item);
  const link = getLink(item);

  return (
    <div className="text-foreground flex h-full w-full flex-col">
      {item.heading && <h3 className="heading-lg">{item.heading}</h3>}

      {paragraphs.map((paragraph, paragraphIndex) => (
        <p key={`paragraph-${paragraphIndex}`} className="text-lead">
          {paragraph}
        </p>
      ))}

      {listItems.length > 0 && (
        <ul className="mt-6 flex flex-col gap-2">
          {listItems.map((entry) => (
            <li key={entry} className="flex items-start gap-2 text-sm font-medium sm:text-base">
              {entry}
            </li>
          ))}
        </ul>
      )}

      {link?.href && (
        <a
          href={link.href}
          onClick={(e) => {
            e.preventDefault();
          }}
          className={`group mt-[1vw] inline-flex w-fit items-center gap-2 text-[1.2vw] leading-[1.2] no-underline ${link.className || ''}`}
          target={link.target}
          rel={link.rel || (link.target === '_blank' ? 'noreferrer' : undefined)}
        >
          <span className="relative inline-block w-fit after:absolute after:bottom-[-2%] after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.62,0.05,0.01,0.99)] after:content-[''] group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100">
            {link.text || link.label}
          </span>

          <ArrowRight className="h-[1em] w-[1em] flex-none transition-transform duration-300 group-hover:-rotate-45 group-focus-visible:-rotate-45" />
        </a>
      )}
    </div>
  );
};

function StickyContentComp({
  items = [],
  className = '',
  leftClassName = '',
  rightClassName = '',
  contentClassName = '',
  imageClassName = '',
  containerHeight,
  bgColor,
  contentEnterYPercent = 12,
  contentExitYPercent = -12,
  contentTransitionDuration = 0.8,
  contentDelay = 0.28,
  stepGap = 2,
  enableImageScaleFlow = true,
  initialImageScale = 1.5,
  activeImageScale = 1.2,
  exitImageScale = 1,
}) {
  // State & refs
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const contentRefsRef = useRef([]);
  const imageRefsRef = useRef([]);
  const lenis = null;

  // Effects
  useLayoutEffect(() => {
    if (!sectionRef.current || !stickyRef.current || !items.length) {
      return;
    }

    const reducedMotion = prefersReducedMotion();

    const context = gsap.context(() => {
      // Initial element state
      const contents = contentRefsRef.current;
      const images = imageRefsRef.current;

      contents.forEach((content, index) => {
        gsap.set(content, {
          autoAlpha: index === 0 ? 1 : 0,
          yPercent: index === 0 ? 0 : contentEnterYPercent,
          zIndex: items.length - index,
        });
      });

      // Reduced motion: images crossfade in place - no clip-path wipe or
      // scale, so only the active image is visible at a time via autoAlpha.
      images.forEach((image, index) => {
        gsap.set(image, {
          autoAlpha: reducedMotion ? (index === 0 ? 1 : 0) : 1,
          zIndex: items.length - index,
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: reducedMotion ? 1 : enableImageScaleFlow ? (index === 0 ? activeImageScale : initialImageScale) : 1,
          transformOrigin: 'center center',
        });
      });

      // Scroll timeline
      const totalTimelineDuration = Math.max(1, (items.length - 1) * stepGap);
      const snapValues =
        items.length > 1 ? Array.from({ length: items.length }, (_, index) => index / (items.length - 1)) : [0];
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          snap:
            items.length > 1
              ? {
                  snapTo: snapValues,
                  duration: { min: 0.2, max: 0.5 },
                  ease: 'power2.inOut',
                  delay: 0,
                  inertia: false,
                  onStart: () => {
                    lenis?.stop();
                  },
                  onComplete: () => {
                    lenis?.start();
                  },
                }
              : false,
        },
      });

      items.forEach((_, index) => {
        if (index === items.length - 1) {
          return;
        }

        const currentContent = contents[index];
        const nextContent = contents[index + 1];
        const currentImage = images[index];
        const nextImage = images[index + 1];
        const stepStart = index * stepGap;
        const nextContentStart = stepStart + contentTransitionDuration + contentDelay;

        timeline
          .to(
            currentContent,
            {
              autoAlpha: 0,
              yPercent: contentExitYPercent,
              duration: contentTransitionDuration,
              ease: 'power2.inOut',
            },
            stepStart
          )
          .fromTo(
            nextContent,
            {
              autoAlpha: 0,
              yPercent: contentEnterYPercent,
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: contentTransitionDuration,
              ease: 'power2.inOut',
            },
            nextContentStart
          )
          .to(
            currentImage,
            reducedMotion
              ? { autoAlpha: 0, duration: stepGap, ease: 'none' }
              : {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  scale: enableImageScaleFlow ? exitImageScale : 1,
                  duration: stepGap,
                  ease: 'none',
                },
            stepStart
          );

        if (reducedMotion) {
          timeline.to(nextImage, { autoAlpha: 1, duration: stepGap, ease: 'none' }, stepStart);
        } else if (enableImageScaleFlow) {
          timeline.to(
            nextImage,
            {
              scale: activeImageScale,
              duration: stepGap,
              ease: 'none',
            },
            stepStart
          );
        }
      });

      timeline.duration(totalTimelineDuration);
      ScrollTrigger.refresh();
    }, sectionRef);

    // Cleanup
    return () => context.revert();
  }, [
    items,

    contentEnterYPercent,
    contentExitYPercent,
    contentTransitionDuration,
    contentDelay,
    stepGap,
    enableImageScaleFlow,
    initialImageScale,
    activeImageScale,
    exitImageScale,
  ]);

  if (!items.length) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className={`relative flex w-screen justify-between ${className}`}
      style={{
        height: containerHeight || `${items.length * 100}vh`,
        ...(bgColor ? { backgroundColor: bgColor } : null),
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-screen w-full justify-between max-[1025px]:h-screen max-[1025px]:flex-col-reverse max-[1025px]:justify-start max-[1025px]:px-[5vw] max-md:px-[6vw]"
      >
        <div
          className={`relative h-full w-[42%] max-[1025px]:h-[55%] max-[1025px]:w-full ${bgColor ? '' : 'bg-background'} ${leftClassName}`}
          style={bgColor ? { backgroundColor: bgColor } : undefined}
        >
          {items.map((item, index) => (
            <div
              key={`content-${index}`}
              ref={(element) => {
                contentRefsRef.current[index] = element;
              }}
              className={`absolute inset-0 h-full w-full pt-[35%] pl-[5vw] opacity-0 max-[1025px]:pt-[7%] max-[1025px]:pl-0 max-md:pt-[10%] [&_a]:mb-[1vw] [&_a]:text-[1.2vw] max-[1025px]:[&_a]:mb-[3vw] max-[1025px]:[&_a]:text-[2.8vw] max-md:[&_a]:text-[4.5vw] [&_h3]:mb-[2.5vw] [&_h3]:text-[4vw] max-[1025px]:[&_h3]:mb-[4vw] max-[1025px]:[&_h3]:text-[5.5vw] max-md:[&_h3]:text-[7.5vw] [&_li]:mb-[0.5vw] [&_li]:text-[1.05vw] max-[1025px]:[&_li]:mb-[1vw] max-[1025px]:[&_li]:text-[2.5vw] max-md:[&_li]:text-[4vw] [&_p]:mb-[1vw] [&_p]:text-[1.2vw] max-[1025px]:[&_p]:mb-[3vw] max-[1025px]:[&_p]:text-[2.8vw] max-md:[&_p]:text-[4.5vw] [&_ul]:mb-[1vw] max-[1025px]:[&_ul]:mb-[4vw] ${contentClassName}`}
            >
              {renderStickyContent(item)}
            </div>
          ))}
        </div>

        <div
          className={`relative h-full w-1/2 overflow-hidden max-[1025px]:mt-[7vh] max-[1025px]:h-[37%] max-[1025px]:w-full max-[1025px]:rounded-[3.5vw] ${rightClassName}`}
        >
          {items.map((item, index) => (
            <div
              key={`image-${index}`}
              ref={(element) => {
                imageRefsRef.current[index] = element;
              }}
              className={`absolute inset-0 h-full w-full opacity-0 ${imageClassName}`}
            >
              <img
                src={item.image}
                alt={item.alt || item.imageAlt || `sticky-image-${index + 1}`}
                className="h-full w-full object-cover"
                width={item.width || 1080}
                height={item.height || 1080}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function StickyContentWrapper({
  items = defaultItems,
  bgColor,
  contentEnterYPercent = 2,
  contentTransitionDuration = 0.9,
  initialImageScale = 1.5,
  activeImageScale = 1.2,
  exitImageScale = 1,
}) {
  return (
    <StickyContentComp
      items={items}
      bgColor={bgColor}
      contentEnterYPercent={contentEnterYPercent}
      contentExitYPercent={-2}
      contentTransitionDuration={contentTransitionDuration}
      contentDelay={0.35}
      initialImageScale={initialImageScale}
      activeImageScale={activeImageScale}
      exitImageScale={exitImageScale}
    />
  );
}
