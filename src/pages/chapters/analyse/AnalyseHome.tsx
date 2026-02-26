import { Link } from 'react-router-dom';

const chapters = [
  {
    path: '/chapitres/analyse/fonctions-exponentielles',
    title: 'Fonctions exponentielles',
    description: 'Croissance exponentielle, fonction $e^x$',
    icon: '⚡'
  },
  {
    path: '/chapitres/analyse/fonctions-reciproques',
    title: 'Fonctions réciproques',
    description: 'Réciproques, symétrie par rapport à y = x',
    icon: '🔁'
  },
  {
    path: '/chapitres/analyse/etude-fonctions',
    title: 'Étude de fonctions',
    description: 'Panorama des fonctions usuelles et de leurs graphes',
    icon: '📚'
  },
  {
    path: '/chapitres/analyse/suites',
    title: 'Suites',
    description: 'Suites arithmétiques et géométriques, convergence',
    icon: '📈'
  },
  {
    path: '/chapitres/analyse/limites',
    title: 'Limites',
    description: 'Limites de fonctions, formes indéterminées',
    icon: '🎯'
  },
  {
    path: '/chapitres/analyse/derivabilite',
    title: 'Dérivabilité',
    description: 'Dérivées, tangentes, applications',
    icon: '📉'
  },
  {
    path: '/chapitres/analyse/logarithme',
    title: 'Logarithme',
    description: 'Fonction logarithme népérien, croissance exponentielle',
    icon: '📊'
  },
  {
    path: '/chapitres/analyse/integrale',
    title: 'Intégrale',
    description: 'Intégrales, aire sous courbe, primitives',
    icon: '🔢'
  }
];

export function AnalyseHome() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Chapitre : Analyse</h1>
        <p className="text-lg text-gray-600">
          Explorez les concepts fondamentaux de l'analyse mathématique avec des visualisations interactives
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chapters.map((chapter) => (
          <Link
            key={chapter.path}
            to={chapter.path}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-blue-400"
          >
            <div className="text-4xl mb-3">{chapter.icon}</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{chapter.title}</h2>
            <p className="text-gray-600">{chapter.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

