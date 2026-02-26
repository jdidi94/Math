import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';
import { CroissanceExponentielle } from '../../../../components/math/logarithme/CroissanceExponentielle';
import { TempsDoublement } from '../../../../components/math/logarithme/TempsDoublement';
import { ExpoVsLineaire } from '../../../../components/math/fonctions/ExpoVsLineaire';
import { ExpoLimites } from '../../../../components/math/fonctions/ExpoLimites';

export function FonctionsExponentielles() {
  const explanation = {
    simple: (
      <>
        Une fonction exponentielle grandit (ou diminue) très vite. Par exemple, si une quantité est multipliée par 2
        toutes les heures, elle suit une croissance exponentielle. La fonction <MathDisplay expression="e^x" /> est la
        plus importante, car elle apparaît partout en sciences.
      </>
    ),
    advanced: (
      <>
        Une fonction exponentielle est de la forme <MathDisplay expression="f(x)=a^x" /> (avec{' '}
        <MathDisplay expression="a>0" /> et <MathDisplay expression="a \neq 1" />
        ). Le cas fondamental est <MathDisplay expression="f(x)=e^x" />. On a <MathDisplay expression="e^x>0" /> pour
        tout <MathDisplay expression="x" />, f est strictement croissante, et ses limites sont{' '}
        <MathDisplay expression="\lim_{x\to-\infty} e^x=0" /> et{' '}
        <MathDisplay expression="\lim_{x\to+\infty} e^x=+\infty" />.
      </>
    ),
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Fonctions exponentielles</h1>
        <p className="text-lg text-gray-600">
          Croissance exponentielle, fonction <MathDisplay expression="e^x" />, limites et variations
        </p>
      </div>

      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Exemple réel : croissance (bactéries / intérêts composés)</h2>
        <p className="text-gray-700 mb-3">
          Quand une quantité est multipliée par un même facteur à intervalles réguliers (doublement, intérêts
          composés, reproduction), on obtient une croissance exponentielle.
        </p>
        <p className="text-gray-700">
          Une écriture typique est <MathDisplay expression="P(t)=P_0 e^{kt}" /> (avec <MathDisplay expression="k>0" />).
        </p>
      </section>

      <SimpleExplanation explanation={explanation} />

      <section className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <h2 className="text-2xl font-bold">📚 Définition & propriétés</h2>
        <div>
          <p className="text-gray-700 mb-2">Fonction exponentielle (base a) :</p>
          <MathDisplay expression="f(x)=a^x" block />
          <p className="text-center text-gray-600">
            (avec <MathDisplay expression="a>0" /> et <MathDisplay expression="a \neq 1" />)
          </p>
        </div>
        <div>
          <p className="text-gray-700 mb-2">Fonction exponentielle de base e :</p>
          <MathDisplay expression="f(x)=e^x" block />
          <ul className="mt-2 space-y-1 text-gray-700">
            <li>
              <strong>Signe</strong> : <MathDisplay expression="e^x>0" /> pour tout x
            </li>
            <li>
              <strong>Variation</strong> : la fonction exponentielle est strictement croissante
            </li>
            <li>
              <strong>Limites</strong> : <MathDisplay expression="\lim_{x\to-\infty} e^x=0" /> et{" "}
              <MathDisplay expression="\lim_{x\to+\infty} e^x=+\infty" />
            </li>
          </ul>
        </div>
      </section>

      <EquationExplainer equation="P(t)=P_0 e^{kt}" title="Décomposition d’un modèle exponentiel" />

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">🎮 Simulateurs & visualisations</h2>
        <ExpoVsLineaire />
        <ExpoLimites />
        <CroissanceExponentielle />
        <TempsDoublement />
      </section>

      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 :</p>
            <p className="text-gray-700">
              Calculer <MathDisplay expression="e^{\ln(5)}" />.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : 5 (car <MathDisplay expression="e^x" /> et <MathDisplay expression="\ln(x)" /> sont
              réciproques).
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 :</p>
            <p className="text-gray-700">
              Résoudre <MathDisplay expression="e^x=7" />.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : <MathDisplay expression="x = \ln(7)" />.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}


