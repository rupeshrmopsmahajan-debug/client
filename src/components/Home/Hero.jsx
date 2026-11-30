import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import ScrambleText from '../../miniComponents/ScrambleText';
import LinkButton from '../../miniComponents/LinkButton';

const VIDEO_SRC = '/home/hero.mp4';

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= breakpoint);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);
  return isMobile;
}

export function ContainerScroll({ children, overlay, mobileContent }) {
  const containerRef = useRef(null);
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.25,
  });
  const finalState = useMotionValue(1);
  const progress = reduceMotion ? finalState : smooth;

  const width = useTransform(progress, [0, 0.45], ['96vw', '100vw']);
  const height = useTransform(progress, [0, 0.45], ['96vh', '100vh']);
  const radius = useTransform(progress, [0, 0.45], [10, 0]);
  const videoScale = useTransform(progress, [0, 0.55], [1.12, 1]);

  const shade = useTransform(progress, [0, 0.45], [0.25, 0.6]);

  const titleY = useTransform(progress, [0, 0.45], [0, -70]);
  const titleScale = useTransform(progress, [0, 0.45], [1, 0.94]);
  const detailOpacity = useTransform(progress, [0.25, 0.55], [0, 1]);
  const detailY = useTransform(progress, [0.25, 0.55], [24, 0]);

  if (isMobile) {
    return (
      <section id="hero-section">
        <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">{children}</div>
        <div className="px-5 py-8">{mobileContent}</div>
      </section>
    );
  }

  return (
    <section ref={containerRef} id="hero-section" className="relative h-[135vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="flex h-full w-full items-center justify-center">
          <motion.div
            style={{
              width,
              height,
              borderRadius: radius,
              willChange: 'transform, width, height',
            }}
            className="relative max-w-none overflow-hidden bg-neutral-900"
          >
            <motion.div style={{ scale: videoScale }} className="absolute inset-0">
              {children}
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-black/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.25)_100%)]" />
            </motion.div>

            <motion.div style={{ opacity: shade }} className="absolute inset-0" />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/30" />

            {overlay?.({ titleY, titleScale, detailOpacity, detailY })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroCopy() {
  const animatedWords = ['Revenue', 'Pipeline', 'Impact'];

  return (
    <div className="flex max-w-xl flex-col items-start text-left">
      <h1 className="heading-xl">
        <span className="block">Make your</span>

        <ScrambleText words={animatedWords} className="text-primary italic" interval={2000} />
      </h1>

      <p className="sm:text-muted dark:text-foreground mt-4 max-w-sm text-base leading-relaxed md:text-lg">
        Streaming, immersive and production tools built for brands that want to be seen.
      </p>

      {/* <a href="#contact" className="btn btn-primary mt-6 md:mt-8 md:px-7">
        Start a project
      </a> */}

      {/* <ArrowFillButton
        btnText="Start a project"
        href="#"
        onClick={(event) => event.preventDefault()}
        className=""
        bgColor="#ff5f00"
        textColor="#ffffff"
        fillBgColor="#ffffff"
        fillTextColor="#ff5f00"
        hoverFillBgColor="#ffffff"
        hoverFillTextColor="#ff5f00"
        arrowColor
        hoverArrowColor
      /> */}


              <LinkButton
                  btnText="Read case study"
                  mobileText="Read case study"
                  href="#"
                  textColor="currentColor"
                  hoverColor="#D74A7E"
                  compact={false}
                  disableNavigation
                  className="mt-6 md:mt-8"
                />


    </div>
  );
}

function HeroOverlay(props) {
  return (
    <motion.div
      style={{ y: props?.titleY, scale: props?.titleScale }}
      className="absolute inset-0 flex items-end justify-start p-12 text-white lg:p-16"
    >
      <HeroCopy />
    </motion.div>
  );
}

export default function HeroScroll() {
  return (
    <ContainerScroll overlay={(props) => <HeroOverlay {...props} />} mobileContent={<HeroCopy />}>
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        src={VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
    </ContainerScroll>
  );
}
