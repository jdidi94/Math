import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Bienvenue sur BacMath
        </h1>
        <p className="text-xl text-gray-600">
          Votre plateforme interactive pour maîtriser les mathématiques
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Link
          to="/chapitres/analyse"
          className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-lg shadow-lg transition-transform hover:scale-105"
        >
          <h2 className="text-2xl font-bold mb-2">📊 Analyse</h2>
          <p>Suites, limites, dérivées, intégrales</p>
        </Link>

        <Link
          to="/chapitres/geometrie"
          className="bg-green-500 hover:bg-green-600 text-white p-6 rounded-lg shadow-lg transition-transform hover:scale-105"
        >
          <h2 className="text-2xl font-bold mb-2">📐 Géométrie</h2>
          <p>Complexes, produit scalaire, 3D</p>
        </Link>

        <Link
          to="/chapitres/probabilites"
          className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-lg shadow-lg transition-transform hover:scale-105"
        >
          <h2 className="text-2xl font-bold mb-2">🎲 Probabilités</h2>
          <p>Loi binomiale, loi normale</p>
        </Link>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold mb-4">✨ Fonctionnalités</h3>
        <ul className="space-y-2 text-gray-700">
          <li>✅ Simulateurs interactifs pour visualiser les concepts</li>
          <li>✅ Explications adaptées (simple et avancée)</li>
          <li>✅ Exercices avec feedback intelligent</li>
          <li>✅ Visualisations graphiques dynamiques</li>
          <li>✅ Exemples concrets du monde réel</li>
        </ul>
      </div>
    </div>
  );
}

