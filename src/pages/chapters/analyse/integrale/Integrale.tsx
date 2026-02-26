import { RectanglesAnimation } from '../../../../components/math/integrale/RectanglesAnimation';
import { AireSousCourbe } from '../../../../components/math/integrale/AireSousCourbe';
import { SimpleExplanation } from '../../../../components/pedagogie/SimpleExplanation';
import { MathDisplay } from '../../../../components/math/MathDisplay';
import { EquationExplainer } from '../../../../components/math/EquationExplainer';
import { PrimitivesUsuelles } from '../../../../components/math/integrale/PrimitivesUsuelles';
import { IntegrationParParties } from '../../../../components/math/integrale/IntegrationParParties';
import { FonctionDefinieParIntegrale } from '../../../../components/math/integrale/FonctionDefinieParIntegrale';
import { VolumeDeRotation } from '../../../../components/math/integrale/VolumeDeRotation';
import { ValeurMoyenne } from '../../../../components/math/integrale/ValeurMoyenne';

export function Integrale() {
  const explanation = {
    simple: "L'intégrale, c'est comme calculer l'aire sous une courbe. Imaginez que vous avez un graphique d'une fonction, et vous voulez savoir quelle est l'aire de la région entre la courbe et l'axe horizontal, entre deux points. C'est exactement ce que fait l'intégrale. On peut l'approximer en découpant cette région en petits rectangles et en additionnant leurs aires.",
    advanced: "L'intégrale définie d'une fonction f sur un intervalle [a, b], notée ∫_a^b f(x) dx, représente l'aire algébrique de la région délimitée par la courbe de f, l'axe des abscisses, et les droites x = a et x = b. Si F est une primitive de f, alors ∫_a^b f(x) dx = F(b) - F(a) (théorème fondamental de l'analyse)."
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Intégrale</h1>
        <p className="text-lg text-gray-600">
          Comprenez l'intégrale comme aire sous la courbe, primitive et bien plus.
        </p>
      </div>

      {/* Introduction réelle */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">💡 Le concept d'accumulation</h2>
        <p className="text-gray-700 mb-4">
          Imaginez que vous avez un graphique de la vitesse d'une voiture en fonction du temps. 
          L'aire sous cette courbe entre deux instants représente la distance totale parcourue. L'intégrale est un outil pour calculer cette accumulation.
        </p>
        <p className="text-gray-700">
          De manière générale, si une fonction représente un taux de variation (vitesse, débit, etc.), son intégrale représente la quantité totale accumulée sur un intervalle.
        </p>
      </section>

      {/* Explication */}
      <SimpleExplanation explanation={explanation} />

      {/* Définition mathématique */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">📚 Définition et Théorème Fondamental</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold mb-2">Approche par les sommes de Riemann</h3>
            <p className="text-gray-700 mb-2">
              L'intégrale peut être vue comme la limite de la somme des aires de rectangles infiniment fins sous la courbe :
            </p>
            <MathDisplay expression="\int_a^b f(x) \, dx = \lim_{n \to \infty} \sum_{i=1}^n f(x_i^*) \Delta x" block />
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Théorème fondamental de l'analyse</h3>
            <p className="text-gray-700 mb-2">
              Ce théorème relie l'intégration à la dérivation. Si F est une primitive de f (c'est-à-dire <MathDisplay expression="F'(x)=f(x)" />), alors :
            </p>
            <MathDisplay expression="\int_a^b f(x) \, dx = F(b) - F(a)" block />
            <EquationExplainer 
              equation="\int_a^b f(x) \, dx = F(b) - F(a)"
              title="Anatomie du Théorème"
            />
          </div>
        </div>
      </section>

      {/* Visualisations */}
      <section>
        <h2 className="text-2xl font-bold mb-4">🎮 Visualisations Interactives</h2>
        <div className="space-y-6">
          <RectanglesAnimation functionExpr="x^2" a={0} b={2} />
          <AireSousCourbe />
        </div>
      </section>
      
      {/* Propriétés */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">📜 Propriétés des Intégrales</h2>
        <div className="grid md:grid-cols-2 gap-6 text-gray-700">
          <div>
            <h4 className="font-semibold text-lg">Linéarité</h4>
            <MathDisplay expression="\int_a^b (\alpha f(x) + \beta g(x))dx = \alpha\int_a^b f(x)dx + \beta\int_a^b g(x)dx" block/>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Relation de Chasles</h4>
            <p>Permet de "couper" une intégrale en deux :</p>
            <MathDisplay expression="\int_a^c f(x)dx = \int_a^b f(x)dx + \int_b^c f(x)dx" block/>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Inversion des bornes</h4>
            <MathDisplay expression="\int_a^b f(x)dx = - \int_b^a f(x)dx" block/>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Intégrale sur un intervalle nul</h4>
            <MathDisplay expression="\int_a^a f(x)dx = 0" block/>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Positivité</h4>
            <p>Si <MathDisplay expression="f(x) \ge 0" /> sur <MathDisplay expression="[a,b]" />, alors :</p>
            <MathDisplay expression="\int_a^b f(x)dx \ge 0" block/>
          </div>
           <div>
            <h4 className="font-semibold text-lg">Croissance</h4>
            <p>Si <MathDisplay expression="f(x) \le g(x)" /> sur <MathDisplay expression="[a,b]" />, alors :</p>
            <MathDisplay expression="\int_a^b f(x)dx \le \int_a^b g(x)dx" block/>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Parité</h4>
             <p>Pour un intervalle symétrique <MathDisplay expression="[-a, a]" />:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Si f est <strong>paire</strong>, <MathDisplay expression="\int_{-a}^a f(x)dx = 2\int_0^a f(x)dx" /></li>
              <li>Si f est <strong>impaire</strong>, <MathDisplay expression="\int_{-a}^a f(x)dx = 0" /></li>
            </ul>
          </div>
        </div>
      </section>

      <h2 className="text-3xl font-bold text-center pt-8 border-t">Techniques de Calcul</h2>

      {/* Primitives */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">❖ Primitives et Calcul Direct</h3>
        <PrimitivesUsuelles />
      </section>

      {/* Intégration par parties */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">❖ Intégration par Parties</h3>
        <IntegrationParParties />
      </section>

      <h2 className="text-3xl font-bold text-center pt-8 border-t">Applications</h2>

      {/* Fonction définie par une intégrale */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">❖ Fonction Définie par une Intégrale</h3>
        <FonctionDefinieParIntegrale />
      </section>
      
      {/* Valeur Moyenne */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">❖ Valeur Moyenne d'une fonction</h3>
        <ValeurMoyenne />
      </section>

      {/* Aire / volume */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">❖ Calcul d’Aires et de Volumes</h3>
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4 text-gray-700">
          <div>
            <h4 className="font-semibold text-lg">Aire entre deux courbes</h4>
            <p>
              Pour trouver l'aire de la région délimitée par les courbes de <MathDisplay expression="f(x)"/> et <MathDisplay expression="g(x)"/> entre <MathDisplay expression="x=a"/> et <MathDisplay expression="x=b"/>, on calcule :
            </p>
             <MathDisplay expression="A = \int_a^b |f(x)-g(x)|\\,dx" block />
             <p className="text-sm mt-2">La valeur absolue est cruciale car elle garantit que l'on mesure une distance positive entre les courbes, peu importe laquelle est au-dessus de l'autre.</p>
          </div>
          <div className="border-t pt-4">
            <h4 className="font-semibold text-lg">Volume de révolution</h4>
            <p>
              On peut calculer le volume d'un solide généré en faisant tourner la courbe d'une fonction <MathDisplay expression="f(x)"/> autour de l'axe des abscisses sur <MathDisplay expression="[a,b]"/> (méthode des disques) :
            </p>
            <MathDisplay expression="V = \pi \int_a^b [f(x)]^2 \\,dx" block />
          </div>
        </div>
        <VolumeDeRotation />
      </section>

      {/* Exercices rapides */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">✏️ Exercices Rapides</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold mb-2">Exercice 1 : Calcul direct</p>
            <p className="text-gray-700">
              Calculez <MathDisplay expression="\int_0^2 x^2 \, dx" />
            </p>
            <p className="text-sm text-gray-500 mt-2">
              <strong>Réponse :</strong> Une primitive de <MathDisplay expression="x^2" /> est <MathDisplay expression="\frac{x^3}{3}" />. Donc <MathDisplay expression="\int_0^2 x^2 dx = [\frac{x^3}{3}]_0^2 = \frac{2^3}{3} - \frac{0^3}{3} = \frac{8}{3}" />.
            </p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold mb-2">Exercice 2 : Aire</p>
            <p className="text-gray-700">
              Quelle est l'aire sous la courbe <MathDisplay expression="y = x" /> entre <MathDisplay expression="x=1" /> et <MathDisplay expression="x=3" /> ?
            </p>
            <p className="text-sm text-gray-500 mt-2">
              <strong>Réponse :</strong> <MathDisplay expression="\int_1^3 x dx = [\frac{x^2}{2}]_1^3 = \frac{3^2}{2} - \frac{1^2}{2} = \frac{9-1}{2} = 4" />.
            </p>
          </div>
        </div>
      </section>

      {/* Erreurs fréquentes */}
      <section className="bg-red-50 p-6 rounded-lg border border-red-200">
        <h2 className="text-2xl font-bold mb-4 text-red-900">⚠️ Erreurs Fréquentes</h2>
        <ul className="space-y-2 text-gray-700 list-disc list-inside">
          <li><strong>Oublier la constante d'intégration :</strong> 
            Lors du calcul d'une intégrale <em>indéfinie</em> (une primitive), il faut toujours ajouter la constante <MathDisplay expression="+ C" />.
          </li>
          <li><strong>Confondre intégrale définie et indéfinie :</strong> 
            Une intégrale définie (avec des bornes) donne un nombre (une aire, une valeur). Une intégrale indéfinie donne une famille de fonctions (les primitives).
          </li>
          <li><strong>Mauvaise application du théorème fondamental :</strong> 
            N'oubliez pas l'ordre : <MathDisplay expression="F(b) - F(a)" />, pas l'inverse.
          </li>
          <li><strong>Négliger la valeur absolue pour l'aire entre courbes :</strong>
            Oublier le <MathDisplay expression="|\cdot|" /> dans <MathDisplay expression="\int |f-g|" /> peut mener à une aire incorrecte, voire négative.
          </li>
        </ul>
      </section>
    </div>
  );
}

