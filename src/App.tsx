import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import HomeHero from './components/HomeHero.tsx';
import Partners from './components/Partners.tsx';
import { HomeBottomSections, HomeMiddleSections } from './components/HomeSections.tsx';
import CertificateSection from './components/CertificateSection';
import Registration from './components/Registration.tsx';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import FloatingSocial from './components/FloatingSocial.tsx';
import ContactPage from './pages/ContactPage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import CoursesPage from './pages/CoursesPage.tsx';
import CourseDetailPage from './pages/CourseDetailPage.tsx';
import PlacementsPage from './pages/PlacementsPage.tsx';
import GalleryPage from './pages/GalleryPage.tsx';
import WhyKgPage from './pages/WhyKgPage.tsx';
import EventsPage from './pages/EventsPage.tsx';
import VerifyLookupPage from './pages/VerifyLookupPage.tsx';
import VerifyCertificate from './pages/VerifyCertificate.tsx';

// Admin Imports (unchanged)
import AdminLogin from './Admin/pages/AdminLogin.tsx';
import AdminLayout from './Admin/pages/AdminLayout.tsx';
import AdminCertificates from './Admin/pages/AdminCertificates.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const MainLayout = () => (
  <>
    <Navbar />
    <main className="pt-[64px] md:pt-[76px]">
      <Outlet />
    </main>
    <Footer />
    <FloatingSocial />
  </>
);

const HomePage = () => (
  <>
    <HomeHero />
    <Partners />
    <HomeMiddleSections />
    <CertificateSection />
    <HomeBottomSections />
    <Registration />
  </>
);

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="overflow-x-clip font-sans text-ink">
        <Routes>
          {/* Main Website Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
            <Route path="/placements" element={<PlacementsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/why-kg" element={<WhyKgPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/verify" element={<VerifyLookupPage />} />
          </Route>

          {/* Standalone Pages (unchanged) */}
          <Route path="/verify/:id" element={<VerifyCertificate />} />

          {/* Admin Routes (unchanged) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminCertificates />} />
            <Route path="certificates" element={<AdminCertificates />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
};

export default App;
