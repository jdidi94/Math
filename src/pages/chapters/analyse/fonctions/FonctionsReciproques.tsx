import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';
import { ReciproqueVisualizer } from '../../../../components/math/fonctions/ReciproqueVisualizer';

export function FonctionsReciproques() {
  const explanation = {
    simple: (
      <>
        Deux fonctions sont réciproques quand l’une « annule » l’autre. Par exemple,{' '}
        <MathDisplay expression="\ln" /> et <MathDisplay expression="e^x" /> sont réciproques : si vous faites{' '}
        <MathDisplay expression="\ln" /> puis <MathDisplay expression="e^x" />, vous retrouvez la valeur de départ. Sur
        le graphique, les courbes sont symétriques par rapport à la droite <MathDisplay expression="y = x" />.
      </>
    ),
    advanced: (
      <>
        Si <MathDisplay expression="f" /> est bijective sur un intervalle, elle admet une réciproque notée{' '}
        <MathDisplay expression="f^{-1}" />. On a <MathDisplay expression="f(f^{-1}(x))=x" /> et{' '}
        <MathDisplay expression="f^{-1}(f(x))=x" />. Graphiquement, les courbes de <MathDisplay expression="f" /> et{' '}
        <MathDisplay expression="f^{-1}" /> sont symétriques par rapport à la droite d’équation{' '}
        <MathDisplay expression="y=x" />.
      </>
    ),
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Fonctions réciproques</h1>
        <p className="text-lg text-gray-600">Définition, symétrie, exemples (exp/ln, cube/racine cubique)</p>
      </div>

      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Idée clé : « annuler une opération »</h2>
        <p className="text-gray-700 mb-2">
          Si <MathDisplay expression="f(x)=e^x" />, alors <MathDisplay expression="f^{-1}(x)=\\ln(x)" />.
        </p>
        <p className="text-gray-700">
          On a <MathDisplay expression="\\ln(e^x)=x" /> et <MathDisplay expression="e^{\\ln(x)}=x" /> (pour x&gt;0).
        </p>
      </section>

      <SimpleExplanation explanation={explanation} />

      <section className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <h2 className="text-2xl font-bold">📚 Définition</h2>
        <p className="text-gray-700">
          Si une fonction <MathDisplay expression="f" /> est bijective sur un intervalle, elle admet une fonction réciproque{' '}
          <MathDisplay expression="f^{-1}" /> telle que:
        </p>
        <MathDisplay expression="f(f^{-1}(x))=x \quad \text{et} \quad f^{-1}(f(x))=x" block />
        <p className="text-gray-700">
          Graphiquement : la courbe de <MathDisplay expression="f^{-1}" /> est la symétrique de celle de{" "}
          <MathDisplay expression="f" /> par rapport à la droite <MathDisplay expression="y=x" />.
        </p>
      </section>

      <EquationExplainer equation="\\ln(e^x)=x" title="Exemple : ln et exponentielle" />

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">🎮 Visualisation</h2>
        <ReciproqueVisualizer />
      </section>

      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 :</p>
            <p className="text-gray-700">
              Donner la réciproque de <MathDisplay expression="f(x)=x^3" />.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : <MathDisplay expression="f^{-1}(x) = \sqrt[3]{x}" /> (racine cubique).
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 :</p>
            <p className="text-gray-700">
              Simplifier <MathDisplay expression="e^{\\ln(12)}" />.
            </p>
            <p className="text-sm text-gray-500 mt-2">Réponse : 12.</p>
          </div>
        </div>
      </section>
    </div>
  );
}


