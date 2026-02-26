import { TangentSimulator } from '../../../../components/math/derivabilite/TangentSimulator';
import { VitesseVoiture } from '../../../../components/math/derivabilite/VitesseVoiture';
import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';
import { EquationAnatomy } from '../../../../components/math/EquationAnatomy';
import { AccroissementsFinisDemo } from '../../../../components/math/derivabilite/AccroissementsFinisDemo';

export function Derivabilite() {
  const explanation = {
    simple: "La dérivée d'une fonction, c'est comme la vitesse d'une voiture. Si vous regardez un graphique d'une fonction, la dérivée en un point vous dit à quel angle la courbe monte ou descend à cet endroit. C'est la pente de la ligne droite qui 'touche' juste la courbe à ce point (la tangente).",
    advanced: "Soit f une fonction définie sur un intervalle I et a ∈ I. On dit que f est dérivable en a si la limite lim_{h→0} (f(a+h) - f(a))/h existe. Cette limite est notée f'(a) et s'appelle le nombre dérivé de f en a. La fonction dérivée f' associe à chaque x où f est dérivable le nombre f'(x)."
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Dérivabilité</h1>
        <p className="text-lg text-gray-600">
          Comprenez la dérivée comme pente instantanée et vitesse de changement
        </p>
      </div>

      {/* Introduction réelle */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Exemple réel : Vitesse d'une voiture</h2>
        <p className="text-gray-700 mb-4">
          La dérivée, c'est comme la vitesse instantanée d'une voiture. Si vous connaissez 
          la position de la voiture à chaque instant, la dérivée vous donne sa vitesse à 
          chaque moment précis.
        </p>
        <VitesseVoiture />
      </section>

      {/* Explication */}
      <SimpleExplanation explanation={explanation} />

      {/* Définition mathématique */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">📚 Définition mathématique</h2>
        
        <div className="space-y-4">
          <div>
            <p className="text-gray-700 mb-2">
              Soit f une fonction définie sur un intervalle I et a ∈ I. On dit que f est dérivable en a si :
            </p>
            <MathDisplay expression="f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}" block />
            <p className="text-gray-700 mt-2">
              Cette limite, si elle existe, est appelée le <strong>nombre dérivé</strong> de f en a.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Interprétation géométrique</h3>
            <p className="text-gray-700">
              Le nombre dérivé f'(a) est la <strong>pente de la tangente</strong> à la courbe 
              représentative de f au point d'abscisse a.
            </p>
          </div>
        </div>
      </section>

      {/* Décomposition formule */}
      <EquationExplainer 
        equation="f'(x) = 3x^2"
        title="Décomposition de la formule de dérivée"
      />

      {/* Anatomie équation */}
      <EquationAnatomy equation="f'(x) = 3x^2" />

      {/* Simulateur */}
      <section>
        <h2 className="text-2xl font-bold mb-4">🎮 Simulateur de tangente</h2>
        <TangentSimulator functionExpr="x^2" defaultX={1} />
      </section>

      {/* Dérivées usuelles et règles */}
      <section className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <h2 className="text-2xl font-bold">❖ Dérivée des fonctions usuelles & opérations</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded">
            <h3 className="font-semibold mb-2">Dérivées usuelles</h3>
            <ul className="space-y-1 text-gray-700">
              <li>
                <MathDisplay expression="(x^n)' = n x^{n-1}" />
              </li>
              <li>
                <MathDisplay expression="(e^x)' = e^x" />
              </li>
              <li>
                <MathDisplay expression="(\ln x)' = \frac{1}{x}, x>0" />
              </li>
              <li>
                <MathDisplay expression="(\sin x)' = \cos x" />
              </li>
              <li>
                <MathDisplay expression="(\cos x)' = -\sin x" />
              </li>
            </ul>
          </div>

          <div className="p-4 border border-gray-200 rounded">
            <h3 className="font-semibold mb-2">Opérations sur les dérivées</h3>
            <ul className="space-y-1 text-gray-700">
              <li>
                <MathDisplay expression="(f+g)'=f'+g'" />
              </li>
              <li>
                <MathDisplay expression="(fg)'=f'g+fg'" />
              </li>
              <li>
                <MathDisplay expression="\left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^2}" />
              </li>
            </ul>
          </div>
        </div>

        <div className="p-4 bg-blue-50 rounded">
          <h3 className="font-semibold mb-2">❖ Dérivée d’une fonction composée (règle de la chaîne)</h3>
          <MathDisplay expression="(f\circ g)'(x) = f'(g(x))\,g'(x)" block />
          <p className="text-sm text-gray-700 mt-2">Exemples :</p>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>
              <MathDisplay expression="((3x+1)^5)' = 5(3x+1)^4 \cdot 3" />
            </li>
            <li>
              <MathDisplay expression="(e^{2x})' = 2e^{2x}" />
            </li>
          </ul>
        </div>
      </section>

      {/* Sens de variation */}
      <section className="bg-white p-6 rounded-lg shadow-md space-y-3">
        <h2 className="text-2xl font-bold">❖ Sens de variation</h2>
        <p className="text-gray-700">
          Si <MathDisplay expression="f'(x) \ge 0" /> sur un intervalle, alors f est croissante sur cet intervalle.
          Si <MathDisplay expression="f'(x) \le 0" /> alors f est décroissante.
        </p>
        <div className="p-3 bg-green-50 rounded text-sm text-gray-700">
          <p>
            Exemple : pour <MathDisplay expression="f(x)=x^3-3x" />, on a <MathDisplay expression="f'(x)=3x^2-3" />.
            Donc f décroît sur ]-1,1[ et croît sur ]-∞,-1] et [1,+∞[.
          </p>
        </div>
      </section>

      {/* Dérivabilité et continuité */}
      <section className="bg-white p-6 rounded-lg shadow-md space-y-3">
        <h2 className="text-2xl font-bold">❖ Dérivabilité et continuité</h2>
        <p className="text-gray-700">
          Si une fonction est dérivable en un point, alors elle est continue en ce point. L’inverse est faux : une
          fonction peut être continue mais non dérivable (ex: <MathDisplay expression="|x|" /> en 0).
        </p>
      </section>

      {/* TAF / IAF */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">❖ Théorème & inégalité des accroissements finis (TAF / IAF)</h2>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-2">
          <p className="text-gray-700">
            <strong>TAF</strong> (MVT) : si f est continue sur [a,b] et dérivable sur ]a,b[, alors il existe c∈]a,b[ tel que
          </p>
          <MathDisplay expression="f'(c)=\frac{f(b)-f(a)}{b-a}" block />
          <p className="text-gray-700">
            <strong>IAF</strong> : si |f'(x)| ≤ M sur [a,b], alors <MathDisplay expression="|f(b)-f(a)| \le M|b-a|" />.
          </p>
        </div>
        <AccroissementsFinisDemo />
      </section>

      {/* Exercices rapides */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 :</p>
            <p className="text-gray-700">
              Calculez la dérivée de f(x) = x³
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : f'(x) = 3x² (règle de la puissance)
            </p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 :</p>
            <p className="text-gray-700">
              Quelle est la pente de la tangente à la courbe y = x² au point x = 3 ?
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Réponse : f'(x) = 2x, donc f'(3) = 6. La pente est 6.
            </p>
          </div>
        </div>
      </section>

      {/* Erreurs fréquentes */}
      <section className="bg-red-50 p-6 rounded-lg border border-red-200">
        <h2 className="text-2xl font-bold mb-4 text-red-900">⚠️ Erreurs fréquentes</h2>
        <ul className="space-y-2 text-gray-700">
          <li>❌ <strong>Mauvaise dérivation d'un produit :</strong> 
            (fg)' ≠ f'g'. La bonne formule est (fg)' = f'g + fg'.</li>
          <li>❌ <strong>Oublier la règle de la chaîne :</strong> 
            Pour dériver f(g(x)), il faut (f(g(x)))' = f'(g(x)) × g'(x).</li>
          <li>❌ <strong>Confondre dérivée et primitive :</strong> 
            La dérivée est l'opération inverse de l'intégration, mais ce sont deux opérations différentes.</li>
        </ul>
      </section>
    </div>
  );
}

