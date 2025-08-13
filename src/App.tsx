// App.tsx - Main application component
import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import LoadingSpinner from "./components/LoadingSpinner";
import RootLayout from "./layout/RootLayout";
import AboutPage from "./components/moreAboutVictory";
import { ValueServicesPage } from "./pages/valueServices";
import { ValuePropositionSection } from "./components/valuePropositionSection";
import { VictoryAsStrategist } from "./components/victoryAsStrategist";
import ImpactProjectsShowcase from "./components/ImpactProjectsShowcase";
import { VictoryAsCatalyst } from "./components/victoryAsCatalyst";
import ExpertiseRecognitionShowcase from "./components/ExpertiseRecognitionShowcase";
import TestimonialSlider from "./components/TestimonialImpactSection";
import { Awards } from "./components/awards";
import TVMBooksAndCourses from "./components/selarBookBuy";

const HomePage = lazy(() => import("./pages/HomePage"));
const NotFoundPage = lazy(() => import("./components/NotFoundPage"));

const ContactPage = lazy(() => import("./components/ContactPage"));

function App() {
  return (
    <HelmetProvider>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <HomePage />
              </Suspense>
            }
          />

          <Route
            path="/home"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <HomePage />
              </Suspense>
            }
          />

          <Route
            path="/contact"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ContactPage />
              </Suspense>
            }
          />
        </Route>

        <Route
          path="/aboutTVM"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <AboutPage />
            </Suspense>
          }
        />
        <Route
          path="/services"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <ValueServicesPage />
            </Suspense>
          }
        />
        <Route
          path="/founder"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <ValuePropositionSection />
            </Suspense>
          }
        />

        <Route
          path="/strategist"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <VictoryAsStrategist />
            </Suspense>
          }
        />
        <Route
          path="/executioneer"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <ImpactProjectsShowcase />
            </Suspense>
          }
        />
        <Route
          path="/catalyst"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <VictoryAsCatalyst />
            </Suspense>
          }
        />

        <Route
          path="/core-competencies"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <ExpertiseRecognitionShowcase />
            </Suspense>
          }
        />

        <Route
          path="/testimonials"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <TestimonialSlider />
            </Suspense>
          }
        />
        <Route
          path="/awards"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <Awards />
            </Suspense>
          }
        />
        <Route
          path="/download_tvm-book"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <TVMBooksAndCourses />
            </Suspense>
          }
        />

        <Route
          path="*"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Routes>
    </HelmetProvider>
  );
}

export default App;
