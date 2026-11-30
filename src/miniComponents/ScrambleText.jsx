import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function ScrambleText({ words = [], interval = 2500, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words.length) return;

    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);

    return () => clearInterval(id);
  }, [words, interval]);

  if (!words.length) return null;

  return (
    <span className={`inline-block perspective-[1000px] ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="inline-block origin-bottom whitespace-nowrap"
          initial={{
            opacity: 0,
            rotateX: 90,
            y: 20,
          }}
          animate={{
            opacity: 1,
            rotateX: 0,
            y: 0,
          }}
          exit={{
            opacity: 0,
            rotateX: -90,
            y: -20,
          }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ fontFamily: "'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
