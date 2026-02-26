import { CroissanceExponentielle } from '../../../../components/math/logarithme/CroissanceExponentielle';
import { TempsDoublement } from '../../../../components/math/logarithme/TempsDoublement';
import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';

export function Logarithme() {
  const explanation = {
    simple: "Le logarithme, c'est comme l'opération inverse de l'exponentielle. Si vous multipliez des nombres, le logarithme les additionne. Par exemple, si 2³ = 8, alors log₂(8) = 3. Le logarithme népérien (ln) utilise le nombre e (≈2,718) comme base. C'est très utile pour étudier la croissance, comme la croissance des bactéries ou des populations.",
    advanced: "Le logarithme népérien, noté ln, est la fonction réciproque de l'exponentielle. Pour tout x > 0, on a ln(e^x) = x et e^(ln x) = x. Les propriétés fondamentales sont : ln(ab) = ln(a) + ln(b), ln(a/b) = ln(a) - ln(b), et ln(a^n) = n×ln(a). La dérivée de ln(x) est 1/x."
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Logarithme</h1>
        <p className="text-lg text-gray-600">
          Comprenez le logarithme népérien et son lien avec la croissance exponentielle
        </p>
      </div>

      {/* Introduction réelle */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Exemple réel : Croissance bactérienne</h2>
        <p className="text-gray-700 mb-4">
          Imaginez une culture de bactéries qui double toutes les heures. Si vous avez 100 bactéries 
          au départ, après 1 heure vous en avez 200, après 2 heures 400, etc. C'est une croissance exponentielle.
        </p>
        <p className="text-gray-700">
          Le logarithme permet de transformer cette croissance exponentielle en croissance linéaire, 
          ce qui facilite l'analyse. Si P(t) = P₀ × 2^t, alors ln(P(t)) = ln(P₀) + t×ln(2).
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
              Le logarithme népérien, noté ln, est défini pour tout x &gt; 0 comme la fonction réciproque de l'exponentielle :
            </p>
            <MathDisplay expression="\ln(e^x) = x \quad \text{et} \quad e^{\ln x} = x" block />
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Propriétés fondamentales</h3>
            <ul className="space-y-2 text-gray-700">
              <li><MathDisplay expression="\ln(ab) = \ln(a) + \ln(b)" /></li>
              <li><MathDisplay expression="\ln\left(\frac{a}{b}\right) = \ln(a) - \ln(b)" /></li>
              <li><MathDisplay expression="\ln(a^n) = n \times \ln(a)" /></li>
              <li><MathDisplay expression="\frac{d}{dx}[\ln(x)] = \frac{1}{x}" /></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Décomposition formule */}
      <EquationExplainer 
        equation="\ln(e^x) = x"
        title="Relation fondamentale entre logarithme et exponentielle"
      />

      {/* Simulateurs */}
      <section>
        <h2 className="text-2xl font-bold mb-4">🎮 Simulateurs interactifs</h2>
        <div className="space-y-6">
          <CroissanceExponentielle />
          <TempsDoublement />
        </div>
      </section>

      {/* Exercices rapides */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 :</p>
            <p className="text-gray-700">
              Simplifiez ln(2) + ln(3)
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : ln(2) + ln(3) = ln(2×3) = ln(6)
            </p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 :</p>
            <p className="text-gray-700">
              Calculez ln(e^5)
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : ln(e^5) = 5 (par définition de la fonction réciproque)
            </p>
          </div>
        </div>
      </section>

      {/* Erreurs fréquentes */}
      <section className="bg-red-50 p-6 rounded-lg border border-red-200">
        <h2 className="text-2xl font-bold mb-4 text-red-900">⚠️ Erreurs fréquentes</h2>
        <ul className="space-y-2 text-gray-700">
          <li>❌ <strong>ln(a+b) ≠ ln(a) + ln(b) :</strong> 
            Cette propriété n'est vraie que pour la multiplication : ln(ab) = ln(a) + ln(b).</li>
          <li>❌ <strong>ln(a-b) ≠ ln(a) - ln(b) :</strong> 
            Cette propriété n'est vraie que pour la division : ln(a/b) = ln(a) - ln(b).</li>
          <li>❌ <strong>Oublier le domaine :</strong> 
            Le logarithme n'est défini que pour les nombres strictement positifs.</li>
        </ul>
      </section>
    </div>
  );
}

