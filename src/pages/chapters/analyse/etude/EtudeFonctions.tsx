import { Link } from 'react-router-dom';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { FunctionStudyTool } from '../../../../components/math/etude/FunctionStudyTool';

const fonctionsUsuelles = [
  { name: 'Affines', expr: 'ax+b', example: '2x+1', link: null as string | null },
  { name: 'Quadratiques', expr: 'x^2', example: 'x^2-3x+2', link: null as string | null },
  { name: 'Valeur absolue', expr: '|x|', example: '|x|', link: null as string | null },
  { name: 'Inverse', expr: '1/x', example: '1/x', link: null as string | null },
  { name: 'Exponentielle', expr: 'e^x', example: 'e^x', link: '/chapitres/analyse/fonctions-exponentielles' },
  { name: 'Logarithme', expr: 'ln(x)', example: 'ln(x)', link: '/chapitres/analyse/logarithme' }
];

export function EtudeFonctions() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Étude de fonctions (révision)</h1>
        <p className="text-lg text-gray-600">
          Domaine, variations, limites, asymptotes, extremums et lecture de graphes
        </p>
      </div>

      <section className="bg-white p-6 rounded-lg shadow-md space-y-3">
        <h2 className="text-2xl font-bold">🧭 Méthode (très important)</h2>
        <ul className="space-y-2 text-gray-700">
          <li>- <strong>Domaine</strong> : où la fonction existe</li>
          <li>- <strong>Limites</strong> : comportement aux bornes / vers l’infini</li>
          <li>- <strong>Dérivée</strong> : signe de f’ ⇒ sens de variation</li>
          <li>- <strong>Asymptotes</strong> : horizontales/verticales/obliques</li>
          <li>- <strong>Extremums</strong> : points où f’=0 (ou non dérivable)</li>
        </ul>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">📚 Panorama des fonctions usuelles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fonctionsUsuelles.map((f) => (
            <div key={f.name} className="border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">{f.name}</h3>
              <p className="text-gray-700">
                Forme : <MathDisplay expression={f.expr} />
              </p>
              <p className="text-gray-700">
                Exemple : <MathDisplay expression={f.example} />
              </p>
              {f.link ? (
                <div className="mt-3">
                  <Link className="text-blue-600 hover:text-blue-800 font-medium" to={f.link}>
                    Aller au chapitre associé →
                  </Link>
                </div>
              ) : (
                <p className="mt-3 text-sm text-gray-500">Chapitre dédié : bientôt</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">🧪 Bac à sable : étudier une fonction</h2>
        <FunctionStudyTool />
      </section>
    </div>
  );
}


