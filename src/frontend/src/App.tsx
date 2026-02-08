import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import WriteupsListPage from './pages/WriteupsListPage';
import WriteupDetailPage from './pages/WriteupDetailPage';
import UploadWriteupPage from './pages/UploadWriteupPage';
import ResourcesPage from './pages/ResourcesPage';
import DoubtsPage from './pages/DoubtsPage';
import EventsPage from './pages/EventsPage';
import NewsPage from './pages/NewsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProfileSetupModal from './components/auth/ProfileSetupModal';

const rootRoute = createRootRoute({
  component: () => (
    <AppLayout>
      <ProfileSetupModal />
      <Outlet />
    </AppLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const writeupsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/writeups',
  component: WriteupsListPage,
});

const writeupDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/writeups/$id',
  component: WriteupDetailPage,
});

const uploadWriteupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/upload-writeup',
  component: UploadWriteupPage,
});

const resourcesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/resources',
  component: ResourcesPage,
});

const doubtsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/doubts',
  component: DoubtsPage,
});

const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/events',
  component: EventsPage,
});

const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/news',
  component: NewsPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboardPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  writeupsRoute,
  writeupDetailRoute,
  uploadWriteupRoute,
  resourcesRoute,
  doubtsRoute,
  eventsRoute,
  newsRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
