import { SuiteSimulator } from '../../../../components/math/suites/SuiteSimulator';
import { SuiteAnimation } from '../../../../components/math/suites/SuiteAnimation';
import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';
import { MathDisplay } from '../../../../components/math/MathDisplay';

export function Suites() {
  const explanation = {
    simple: "Une suite est une liste de nombres qui suivent une règle. Par exemple, si vous ajoutez toujours le même nombre (comme 2), vous obtenez une suite arithmétique : 1, 3, 5, 7, 9... Si vous multipliez toujours par le même nombre (comme 2), vous obtenez une suite géométrique : 1, 2, 4, 8, 16...",
    advanced: "Une suite numérique est une application de ℕ (ou d'une partie de ℕ) dans ℝ. Une suite arithmétique est définie par u_{n+1} = u_n + r où r est la raison. Une suite géométrique est définie par u_{n+1} = u_n × q où q est la raison. La convergence d'une suite dépend de sa raison et de son premier terme."
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Suites</h1>
        <p className="text-lg text-gray-600">
          Comprenez les suites arithmétiques et géométriques avec des exemples concrets
        </p>
      </div>

      {/* Introduction réelle */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Exemple réel : Intérêts bancaires</h2>
        <p className="text-gray-700 mb-4">
          Imaginez que vous placez 1000€ à la banque avec un taux d'intérêt de 5% par an. 
          Chaque année, votre capital est multiplié par 1,05. C'est une suite géométrique !
        </p>
        <div className="bg-white p-4 rounded">
          <p className="font-mono text-sm">
            Année 0 : 1000€<br />
            Année 1 : 1000 × 1,05 = 1050€<br />
            Année 2 : 1050 × 1,05 = 1102,50€<br />
            Année 3 : 1102,50 × 1,05 = 1157,63€<br />
            ...
          </p>
        </div>
        <p className="text-gray-700 mt-4">
          La formule générale est : <MathDisplay expression="C_n = C_0 \times (1 + t)^n" /> 
          où C₀ est le capital initial, t est le taux d'intérêt, et n est le nombre d'années.
        </p>
      </section>

      {/* Explication */}
      <SimpleExplanation explanation={explanation} />

      {/* Définition mathématique */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">📚 Définitions mathématiques</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold mb-2">Suite arithmétique</h3>
            <p className="text-gray-700 mb-2">
              Une suite (u_n) est arithmétique s'il existe un réel r tel que pour tout n :
            </p>
            <MathDisplay expression="u_{n+1} = u_n + r" block />
            <p className="text-gray-700 mt-2">
              Le terme général est : <MathDisplay expression="u_n = u_0 + n \times r" />
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Suite géométrique</h3>
            <p className="text-gray-700 mb-2">
              Une suite (u_n) est géométrique s'il existe un réel q tel que pour tout n :
            </p>
            <MathDisplay expression="u_{n+1} = u_n \times q" block />
            <p className="text-gray-700 mt-2">
              Le terme général est : <MathDisplay expression="u_n = u_0 \times q^n" />
            </p>
          </div>
        </div>
      </section>

      {/* Décomposition formule */}
      <EquationExplainer 
        equation="u_n = u_0 \\times q^n"
        title="Décomposition de la formule de suite géométrique"
      />

      {/* Simulateurs */}
      <section>
        <h2 className="text-2xl font-bold mb-4">🎮 Simulateurs interactifs</h2>
        <div className="space-y-6">
          <SuiteSimulator type="arithmetic" />
          <SuiteSimulator type="geometric" />
        </div>
      </section>

      {/* Animation convergence */}
      <section>
        <h2 className="text-2xl font-bold mb-4">🎬 Visualisation de la convergence</h2>
        <SuiteAnimation limit={0} initialValue={10} convergenceRate={0.9} />
      </section>

      {/* Exercices rapides */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 :</p>
            <p className="text-gray-700">
              Une suite arithmétique a pour premier terme u₀ = 3 et raison r = 2. 
              Quel est le 10ème terme ?
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : u₁₀ = 3 + 10 × 2 = 23
            </p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 :</p>
            <p className="text-gray-700">
              Une suite géométrique a pour premier terme u₀ = 5 et raison q = 0,5. 
              La suite converge-t-elle ? Vers quelle limite ?
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : Oui, car |q| = 0,5 &lt; 1. La limite est 0.
            </p>
          </div>
        </div>
      </section>

      {/* Erreurs fréquentes */}
      <section className="bg-red-50 p-6 rounded-lg border border-red-200">
        <h2 className="text-2xl font-bold mb-4 text-red-900">⚠️ Erreurs fréquentes</h2>
        <ul className="space-y-2 text-gray-700">
          <li>❌ <strong>Confondre suite arithmétique et géométrique :</strong> 
            L'une additionne toujours la même valeur, l'autre multiplie toujours par la même valeur.</li>
          <li>❌ <strong>Oublier le premier terme :</strong> 
            Dans u_n = u₀ + n×r, n'oubliez pas u₀ !</li>
          <li>❌ <strong>Mauvaise formule pour la convergence :</strong> 
            Une suite géométrique converge si et seulement si |q| &lt; 1.</li>
        </ul>
      </section>
    </div>
  );
}

