import { LimitZoom } from '../../../../components/math/limites/LimitZoom';
import { SinXOverX } from '../../../../components/math/limites/SinXOverX';
import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';

export function Limites() {
  const explanation = {
    simple: "La limite d'une fonction en un point, c'est la valeur vers laquelle la fonction se rapproche de plus en plus quand on s'approche de ce point, même si la fonction n'est pas définie exactement en ce point. Imaginez-vous approcher d'une porte : vous pouvez vous rapprocher infiniment près sans jamais la toucher.",
    advanced: "Soit f une fonction définie sur un intervalle I et a un réel. On dit que f admet une limite L en a si pour tout ε > 0, il existe δ > 0 tel que pour tout x ∈ I avec |x - a| < δ, on a |f(x) - L| < ε. On note lim_{x→a} f(x) = L."
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Limites</h1>
        <p className="text-lg text-gray-600">
          Comprenez le concept de limite avec des visualisations interactives
        </p>
      </div>

      {/* Introduction réelle */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Exemple concret</h2>
        <p className="text-gray-700 mb-4">
          Imaginez que vous vous approchez d'un mur. Vous pouvez vous rapprocher de plus en plus, 
          mais vous ne pouvez jamais le toucher exactement. La limite, c'est cette valeur vers 
          laquelle vous vous rapprochez infiniment.
        </p>
        <p className="text-gray-700">
          En mathématiques, on peut avoir une limite même si la fonction n'est pas définie en ce point. 
          Par exemple, <MathDisplay expression="\lim_{x \to 0} \frac{\sin x}{x} = 1" /> 
          même si la fonction n'est pas définie en x = 0.
        </p>
      </section>

      {/* Explication */}
      <SimpleExplanation explanation={explanation} />

      {/* Définition mathématique */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">📚 Définition mathématique</h2>
        
        <div className="space-y-4">
          <div>
            <p className="text-gray-700 mb-2">
              Soit f une fonction définie sur un intervalle I et a ∈ ℝ. On dit que f admet une limite L en a si :
            </p>
            <MathDisplay expression="\forall \varepsilon > 0, \exists \delta > 0, \forall x \in I, |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon" block />
            <p className="text-gray-700 mt-2">
              On note alors : <MathDisplay expression="\lim_{x \to a} f(x) = L" />
            </p>
          </div>
        </div>
      </section>

      {/* Décomposition formule */}
      <EquationExplainer 
        equation="\lim_{x \to a} f(x) = L"
        title="Décomposition de la notation de limite"
      />

      {/* Visualisations */}
      <section>
        <h2 className="text-2xl font-bold mb-4">🎮 Visualisations interactives</h2>
        <div className="space-y-6">
          <LimitZoom expression="sin(x)/x" limitPoint={0} limitValue={1} />
          <SinXOverX />
        </div>
      </section>

      {/* Exercices rapides */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 :</p>
            <p className="text-gray-700">
              Calculez <MathDisplay expression="\lim_{x \to 2} (x^2 + 3x - 1)" />
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : On peut remplacer directement x par 2 : 2² + 3×2 - 1 = 4 + 6 - 1 = 9
            </p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 :</p>
            <p className="text-gray-700">
              Calculez <MathDisplay expression="\lim_{x \to 0} \frac{x^2 - 4}{x - 2}" />
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : On simplifie d'abord : (x²-4)/(x-2) = (x-2)(x+2)/(x-2) = x+2 (pour x≠2). 
              La limite en 0 est donc 0+2 = 2.
            </p>
          </div>
        </div>
      </section>

      {/* Erreurs fréquentes */}
      <section className="bg-red-50 p-6 rounded-lg border border-red-200">
        <h2 className="text-2xl font-bold mb-4 text-red-900">⚠️ Erreurs fréquentes</h2>
        <ul className="space-y-2 text-gray-700">
          <li>❌ <strong>Confondre limite et valeur :</strong> 
            La limite peut exister même si la fonction n'est pas définie en ce point.</li>
          <li>❌ <strong>Formes indéterminées :</strong> 
            Les formes 0/0, ∞/∞, 0×∞ nécessitent des techniques spéciales (factorisation, règle de l'Hôpital).</li>
          <li>❌ <strong>Oublier les limites à gauche et à droite :</strong> 
            Pour qu'une limite existe, les limites à gauche et à droite doivent être égales.</li>
        </ul>
      </section>
    </div>
  );
}

