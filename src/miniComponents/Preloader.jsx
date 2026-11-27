import { useEffect, useState } from 'react';
import { m } from 'motion/react';

const lines = ['revvknew', 'media.'];

const slideUp = {
  initial: { y: 0 },
  exit: {
    y: '-100vh',
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
  },
};

const textContainer = {
  initial: {},
  enter: {
    transition: {
      delayChildren: 0.35,
      staggerChildren: 0.11,
    },
  },
};

const charVariant = {
  initial: {
    y: '55vh',
    opacity: 0,
    filter: 'blur(10px)',
  },
  enter: {
    y: 0,
    opacity: 0.92,
    filter: 'blur(0.35px)',
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Preloader({ onComplete }) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const updateDimensions = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    let completeTimer;
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      completeTimer = setTimeout(() => {
        onComplete?.();
      }, 1000);
    }, 3050);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const curve = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  return (
    <m.div
      variants={slideUp}
      initial="initial"
      animate={isExiting ? 'exit' : 'initial'}
      className={`fixed inset-0 z-100 flex h-screen w-screen items-center justify-center ${
        dimension.width === 0 ? 'bg-foreground' : 'bg-transparent'
      }`}
    >
      {dimension.width > 0 && (
        <>
          <m.div
            variants={textContainer}
            initial="initial"
            animate="enter"
            className="text-background relative z-10 flex flex-col items-start text-5xl leading-[0.95] font-semibold tracking-wide select-none"
          >
            {lines.map((line, lineIdx) => (
              <div key={lineIdx} className="flex">
                {line.split('').map((char, charIdx) => (
                  <m.span
                    key={`${lineIdx}-${charIdx}`}
                    variants={charVariant}
                    className="inline-block will-change-[transform,opacity,filter]"
                  >
                    {char}
                  </m.span>
                ))}
              </div>
            ))}
          </m.div>

          <svg className="pointer-events-none absolute top-0 left-0 h-[calc(100%+300px)] w-full">
            <m.path
              variants={curve}
              initial="initial"
              animate={isExiting ? 'exit' : 'initial'}
              fill="var(--foreground)"
            />
          </svg>
        </>
      )}
    </m.div>
  );
}
