import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteLayout } from "../components/layout/SiteLayout";
import { PageTransition } from "../components/layout/PageTransition";

/** Route-based code splitting: each page is its own chunk. */
const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const AcademicJourney = lazy(() => import("../pages/AcademicJourney"));
const Expertise = lazy(() => import("../pages/Expertise"));
const ExpertiseDetail = lazy(() => import("../pages/ExpertiseDetail"));
const ProfessionalProfile = lazy(() => import("../pages/ProfessionalProfile"));
const Journal = lazy(() => import("../pages/Journal"));
const ArticleDetails = lazy(() => import("../pages/ArticleDetails"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));
const Privacy = lazy(() => import("../pages/Privacy"));
const Terms = lazy(() => import("../pages/Terms"));
const NotFound = lazy(() => import("../pages/NotFound"));

function PageFallback() {
  return <div className="min-h-[100svh]" aria-busy="true" />;
}

export function AppRoutes() {
  const location = useLocation();
  const page = (el: React.ReactNode) => <PageTransition key={location.pathname}>{el}</PageTransition>;
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={page(<Home />)} />
          <Route path="about" element={page(<About />)} />
          <Route path="academic-journey" element={page(<AcademicJourney />)} />
          <Route path="expertise" element={page(<Expertise />)} />
          <Route path="expertise/:slug" element={page(<ExpertiseDetail />)} />
          <Route path="profile" element={page(<ProfessionalProfile />)} />
          <Route path="journal" element={page(<Journal />)} />
          <Route path="journal/:slug" element={page(<ArticleDetails />)} />
          <Route path="gallery" element={page(<Gallery />)} />
          <Route path="contact" element={page(<Contact />)} />
          <Route path="privacy" element={page(<Privacy />)} />
          <Route path="terms" element={page(<Terms />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Route>
      </Routes>
    </Suspense>
  );
}
