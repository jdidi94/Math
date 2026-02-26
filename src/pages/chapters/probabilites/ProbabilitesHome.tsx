const chapters = [
  {
    path: '/chapitres/probabilites/loi-binomiale',
    title: 'Loi binomiale',
    description: 'Distribution binomiale, simulations',
    icon: '🎲',
    comingSoon: true
  },
  {
    path: '/chapitres/probabilites/loi-normale',
    title: 'Loi normale',
    description: 'Distribution normale, courbe de Gauss',
    icon: '📊',
    comingSoon: true
  }
];

export function ProbabilitesHome() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Chapitre : Probabilités</h1>
        <p className="text-lg text-gray-600">
          Explorez les lois de probabilité avec des simulations interactives
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {chapters.map((chapter) => (
          <div
            key={chapter.path}
            className={`bg-white p-6 rounded-lg shadow-md border border-gray-200 ${
              chapter.comingSoon ? 'opacity-60' : 'hover:shadow-xl transition-all hover:border-purple-400'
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
          </div>
        ))}
      </div>
    </div>
  );
}

