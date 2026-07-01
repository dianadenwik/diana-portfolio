import { Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import Footer from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ErrorBoundary } from 'react-error-boundary';
import { SectionError } from './components/SectionError';

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 dark:text-white flex flex-col">

      <Navigation />
      <main className="max-w-4xl mx-auto px-4 py-8 w-full flex-1">
        <Routes> {/*
  Each page has its own ErrorBoundary so that if one page crashes,
  the others still work. For example, if ContactPage breaks,
  HomePage and ProjectsPage are not affected.

  Navigation is outside of Routes and outside of any ErrorBoundary.
  This means if a component inside Routes crashes, Navigation stays visible.
  If Navigation itself crashed with no boundary, the whole app would go blank.
*/}
  <Route
    path="/"
    element={
      <ErrorBoundary FallbackComponent={SectionError}>
        <HomePage />
      </ErrorBoundary>
    }
  />
  <Route
    path="/projects"
    element={
      <ErrorBoundary FallbackComponent={SectionError}>
        <ProjectsPage />
      </ErrorBoundary>
    }
  />
  <Route
    path="/contact"
    element={
      <ErrorBoundary FallbackComponent={SectionError}>
        <ContactPage />
      </ErrorBoundary>
    }
  />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
      </main>
      <Footer />
    </div>
  );
}