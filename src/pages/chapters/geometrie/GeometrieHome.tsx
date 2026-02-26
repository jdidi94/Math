import { Link } from 'react-router-dom';
const chapters = [
  {
    path: "/chapitres/geometrie/espace-3d ",
    title: 'Géométrie dans l\'espace',
    description: 'Produit scalaire, droites et plans, distances, aires, volumes, sphère',
    icon: '📦',
    comingSoon: false
  },
  {
    path: '/chapitres/geometrie/produit-scalaire',
    title: 'Produit scalaire (rappel)',
    description: 'Vecteurs, projection, angle',
    icon: '➡️',
    comingSoon: true
  },
  {
    path: '/chapitres/geometrie/complexes',
    title: 'Nombres complexes',
    description: 'Représentation, module, argument',
    icon: '🔢',
    comingSoon: true
  }
];

export function GeometrieHome() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Chapitre : Géométrie</h1>
        <p className="text-lg text-gray-600">
          Visualisez la géométrie dans le plan et dans l'espace
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chapters.map((chapter) => (
          <Link
            key={chapter.path}
            to={chapter.path}
            className={`bg-white p-6 rounded-lg shadow-md border border-gray-200 ${
              chapter.comingSoon ? 'opacity-60' : 'hover:shadow-xl transition-all hover:border-green-400'
            }`}
          >
            <div className="text-4xl mb-3">{chapter.icon}</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {chapter.title}
              {chapter.comingSoon && (
                <span className="ml-2 text-sm font-normal text-gray-500">(Bientôt disponible)</span>
              )}
            </h2>
            <p className="text-gray-600">{chapter.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

