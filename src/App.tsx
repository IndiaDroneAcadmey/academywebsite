import React, { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { ApplicationProvider } from './apply/ApplicationContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppChatButton from './components/WhatsAppChatButton';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import WhyIDAPage from './pages/WhyIDAPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import ApplyNowPage from './pages/ApplyNowPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import SitemapPage from './pages/SitemapPage';
import CollaborationPage from './pages/CollaborationPage';
import PartnershipsPage from './pages/PartnershipsPage';
import CurriculumPage from './pages/CurriculumPage';
import GalleryPage from './pages/GalleryPage';
import VideoPage from './pages/VideoPage';
import InternshipPage from './pages/InternshipPage';
import WorkshopRegistrationPage from './pages/WorkshopRegistrationPage';
import Batches100Page from './pages/Batches100Page';
import NotFoundPage from './pages/NotFoundPage';
import PageMeta from './components/PageMeta';
// Loaded only when a visitor picks the Flight Deck theme.
const deck = () => import('./themes/flightdeck/FlightDeck');
const DeckHeader = lazy(() => deck().then((m) => ({ default: m.Header })));
const DeckHome = lazy(() => deck().then((m) => ({ default: m.Home })));
const DeckCourses = lazy(() => deck().then((m) => ({ default: m.Courses })));
const DeckDetail = lazy(() => deck().then((m) => ({ default: m.Detail })));
const DeckApply = lazy(() => deck().then((m) => ({ default: m.Apply })));
const DeckBar = lazy(() => deck().then((m) => ({ default: m.ActionBar })));

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ApplicationProvider>
          <Site />
        </ApplicationProvider>
      </Router>
    </ThemeProvider>
  );
}

// One tree for both themes, so switching does not remount the page and lose what was typed.
function Site() {
  const deckOn = useTheme().theme === 'flightdeck';
  const { pathname } = useLocation();
  return (
      <div className={deckOn ? 'fd-site overflow-x-clip' : 'min-h-screen bg-white overflow-x-clip'}>
        <ScrollToTop />
        <PageMeta />
        <Suspense fallback={null}>
        {deckOn ? <DeckHeader /> : <Header />}
        <main id="main">
        <Routes>
          <Route path="/" element={deckOn ? <DeckHome /> : <HomePage />} />
          <Route path="/courses" element={deckOn ? <DeckCourses /> : <CoursesPage />} />
          <Route path="/courses/:slug" element={deckOn ? <DeckDetail /> : <CourseDetailPage />} />
          <Route path="/why-ida" element={<WhyIDAPage />} />
          <Route path="/success-stories" element={<SuccessStoriesPage />} />
          <Route path="/apply" element={deckOn ? <DeckApply /> : <ApplyNowPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="/collaborate" element={<CollaborationPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/applyintern" element={<InternshipPage />} />
          <Route path="/applyworkshop" element={<WorkshopRegistrationPage />} />
          <Route path="/9k2p5m8r1v4z7q0s3t6w" element={<Batches100Page />} /> {/* Untraceable path for Centennial 100 Batch Offer */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </main>
        <Footer />
        {/* Flight Deck's phone bar has its own WhatsApp button */}
        <div className={deckOn && pathname !== '/apply' ? 'fd-float' : undefined}><WhatsAppChatButton /></div>
        {deckOn && <DeckBar />}
        </Suspense>
      </div>
  );
}

export default App;
