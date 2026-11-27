import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/HomePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <a href="/" className="btn btn-primary">
          Go Home
        </a>
      </div>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: '*',
        element: (
          <div className="content-container section-padding flex flex-col items-center justify-center text-sm max-md:px-4">
            <h1 className="text-foreground text-8xl font-bold md:text-9xl">404</h1>
            <div className="bg-foreground my-5 h-1 w-16 rounded md:my-7"></div>
            <p className="text-foreground text-2xl font-bold md:text-3xl">Page Not Found</p>
            <p className="text-foreground/80 mt-4 max-w-md text-center text-sm md:text-base">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="/" className="btn btn-primary">
                Return Home
              </a>
            </div>
          </div>
        ),
      },
    ],
  },
]);
