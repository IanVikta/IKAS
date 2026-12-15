import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { BrandPreloader } from '@/components/common/BrandPreloader';
import { ScrollToTop } from '@/components/navigation/ScrollToTop';
import { MainLayout } from '@/layouts/MainLayout';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const ServicesPage = lazy(() => import('@/pages/Services/ServicesPage'));
const EventsPage = lazy(() => import('@/pages/Events/EventsPage'));
const ApproachPage = lazy(() => import('@/pages/Approach/ApproachPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-surface-white">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border-subtle border-t-brand-primary" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <BrandPreloader />
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/approach" element={<ApproachPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
