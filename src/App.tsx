import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PageLayout } from './components/layout/PageLayout';
import { Suspense, lazy } from 'react';

// Import lazily all the pages
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const AnalyseHome = lazy(() => import('./pages/chapters/analyse/AnalyseHome').then(module => ({ default: module.AnalyseHome })));
const GeometrieHome = lazy(() => import('./pages/chapters/geometrie/GeometrieHome').then(module => ({ default: module.GeometrieHome })));
const ProbabilitesHome = lazy(() => import('./pages/chapters/probabilites/ProbabilitesHome').then(module => ({ default: module.ProbabilitesHome })));
const Suites = lazy(() => import('./pages/chapters/analyse/suites/Suites').then(module => ({ default: module.Suites })));
const Limites = lazy(() => import('./pages/chapters/analyse/limites/Limites').then(module => ({ default: module.Limites })));
const Derivabilite = lazy(() => import('./pages/chapters/analyse/derivabilite/Derivabilite').then(module => ({ default: module.Derivabilite })));
const Logarithme = lazy(() => import('./pages/chapters/analyse/logarithme/Logarithme').then(module => ({ default: module.Logarithme })));
const Integrale = lazy(() => import('./pages/chapters/analyse/integrale/Integrale').then(module => ({ default: module.Integrale })));
const Exercices = lazy(() => import('./pages/exercices/Exercices').then(module => ({ default: module.Exercices })));
const FonctionsExponentielles = lazy(() => import('./pages/chapters/analyse/fonctions/FonctionsExponentielles').then(module => ({ default: module.FonctionsExponentielles })));
const FonctionsReciproques = lazy(() => import('./pages/chapters/analyse/fonctions/FonctionsReciproques').then(module => ({ default: module.FonctionsReciproques })));
const EtudeFonctions = lazy(() => import('./pages/chapters/analyse/etude/EtudeFonctions').then(module => ({ default: module.EtudeFonctions })));
const Espace3D = lazy(() => import('./pages/chapters/geometrie/Espace3D').then(module => ({ default: module.Espace3D })));

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <Suspense fallback={<div className="p-8 text-center text-gray-500">Chargement de la page...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Chapitres */}
            <Route path="/chapitres/analyse" element={<AnalyseHome />} />
            <Route path="/chapitres/geometrie" element={<GeometrieHome />} />
            <Route path="/chapitres/geometrie/espace-3d" element={<Espace3D />} />
            <Route path="/chapitres/probabilites" element={<ProbabilitesHome />} />
            
            {/* Routes Analyse */}
            <Route path="/chapitres/analyse/suites" element={<Suites />} />
            <Route path="/chapitres/analyse/limites" element={<Limites />} />
            <Route path="/chapitres/analyse/derivabilite" element={<Derivabilite />} />
            <Route path="/chapitres/analyse/logarithme" element={<Logarithme />} />
            <Route path="/chapitres/analyse/integrale" element={<Integrale />} />
            <Route path="/chapitres/analyse/fonctions-exponentielles" element={<FonctionsExponentielles />} />
            <Route path="/chapitres/analyse/fonctions-reciproques" element={<FonctionsReciproques />} />
            <Route path="/chapitres/analyse/etude-fonctions" element={<EtudeFonctions />} />
            
            {/* Autres pages */}
            <Route path="/exercices" element={<Exercices />} />
            <Route path="/simulateurs" element={<div>Simulateurs - En construction</div>} />
            <Route path="/dashboard" element={<div>Dashboard - En construction</div>} />
          </Routes>
        </Suspense>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
