import { useCallback, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'motion/react';
import { router } from './routes/router';
import Preloader from './miniComponents/Preloader';
import { ThemeProvider } from './providers/ThemeProvider';

const PRELOADER_KEY = 'hasVisited';

export default function App() {
  const [showPreloader, setShowPreloader] = useState(() => {
    try {
      return !sessionStorage.getItem(PRELOADER_KEY);
    } catch {
      return false;
    }
  });

  const handleComplete = useCallback(() => {
    try {
      sessionStorage.setItem(PRELOADER_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted environments
    }
    setShowPreloader(false);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <ThemeProvider>
        {showPreloader && <Preloader onComplete={handleComplete} />}
        <RouterProvider router={router} />
      </ThemeProvider>
    </LazyMotion>
  );
}
