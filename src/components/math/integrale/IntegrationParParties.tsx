import { useState } from 'react';
import { MathDisplay } from '../MathDisplay';

const formulaParts = [
  {
    part: "\\int u v'",
    explanation: "L'intégrale de départ, que l'on cherche à simplifier."
  },
  {
    part: 'uv',
    explanation: "Le 'terme de bord', déjà intégré. C'est le produit de u et de la primitive de v'."
  },
  {
    part: "\\int u' v",
    explanation: "La nouvelle intégrale, que l'on espère plus simple à calculer que l'originale."
  }
];

const steps = [
  {
    title: 'Étape 1 : Choisir u et v\'',
    description: "Pour calculer l'intégrale, on doit identifier les deux fonctions qui la composent. On pose :",
    content: "u(x) = x \\text{ et } v'(x) = e^x"
  },
  {
    title: 'Étape 2 : Calculer u\' et v',
    description: "On dérive u et on intègre v'.",
    content: "u'(x) = 1 \\text{ et } v(x) = \\int e^x \\,dx = e^x"
  },
  {
    title: 'Étape 3 : Appliquer la formule',
    description: "On remplace dans la formule IPP :",
    content: "\\int x e^x \\,dx = x e^x - \\int 1 \\cdot e^x \\,dx"
  },
  {
    title: 'Étape 4 : Calculer l\'intégrale restante',
    description: "L'intégrale restante est simple. Le résultat est donc :",
    content: "\\int e^x \\,dx = e^x \\implies x e^x - e^x + C"
  },
  {
    title: 'Résultat final',
    description: "On peut factoriser pour un résultat plus propre :",
    content: "\\int x e^x \\,dx = (x-1)e^x + C"
  }
];

export function IntegrationParParties() {
  const [idx, setIdx] = useState(0);

  const goToStep = (index: number) => {
    setIdx(Math.max(0, Math.min(steps.length - 1, index)));
  };

  const formula = "\\int u(x)v'(x)\\,dx = u(x)v(x) - \\int u'(x)v(x)\\,dx";
  const compactFormula = "\\int u v' = uv - \\int u' v";

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-2">Technique d'Intégration par Parties (IPP)</h3>
        <p className="text-gray-700">
          L'intégration par parties est une méthode puissante qui permet de calculer l'intégrale d'un produit de fonctions.
          Elle est issue de la formule de dérivation d'un produit : <MathDisplay expression="(uv)' = u'v + uv'" />. En intégrant de chaque côté, on obtient la formule de l'IPP.
        </p>
      </div>

      <div className="p-4 bg-blue-50 rounded-lg text-gray-800 border-l-4 border-blue-500">
        <h4 className="font-semibold text-lg mb-2">La Formule</h4>
        <p className="mb-2">La formule complète s'écrit :</p>
        <MathDisplay expression={formula} block />
        <p className="mt-2">En notation abrégée, cela donne :</p>
        <MathDisplay expression={compactFormula} block />
      </div>

      <div className="p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-400">
        <h4 className="font-semibold text-lg mb-2">Anatomie de la formule</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {formulaParts.map(item => (
            <div key={item.part} className="p-3 bg-white rounded-lg shadow-sm">
                <MathDisplay expression={item.part} block/>
                <p className="text-sm text-gray-600 mt-2">{item.explanation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 mt-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
          <h4 className="font-bold mb-2">Comment choisir u et v' ? (Astuce ALPES)</h4>
          <p>
            Le choix de <MathDisplay expression="u" /> et <MathDisplay expression="v'" /> est crucial. Le but est de choisir <MathDisplay expression="u" /> pour que sa dérivée <MathDisplay expression="u'" /> soit plus simple, et de choisir <MathDisplay expression="v'" /> qu'on peut intégrer facilement.
            Un moyen mnémotechnique pour l'ordre de priorité du choix de <MathDisplay expression="u" /> est <strong>ALPES</strong> :
          </p>
          <ul className="list-decimal list-inside mt-2 font-mono">
            <li><strong>A</strong>rcsin/Arccos/Arctan (Fonctions trigonométriques inverses)</li>
            <li><strong>L</strong>ogarithme (ln, log)</li>
            <li><strong>P</strong>olynôme et puissances (x², x, ...)</li>
            <li><strong>E</strong>xponentielle (e℠)</li>
            <li><strong>S</strong>inus/Cosinus (Fonctions trigonométriques)</li>
          </ul>
           <p className="mt-2 text-sm">On choisit pour <MathDisplay expression="u" /> la fonction qui apparaît en premier dans cette liste.</p>
        </div>
      
      <div>
        <h3 className="text-xl font-bold mb-4">Exemple pas-à-pas : <MathDisplay expression="\int x e^x \,dx" /></h3>
        <div className="flex justify-center items-center gap-2 flex-wrap mb-4">
          <button onClick={() => goToStep(idx - 1)} disabled={idx === 0} className="px-3 py-2 rounded-md border bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
            Précédent
          </button>
          {steps.map((s, i) => (
            <button
              key={s.title}
              onClick={() => setIdx(i)}
              className={`px-2 py-1 h-10 w-10 rounded-full text-sm transition-colors ${
                i === idx ? 'bg-blue-600 text-white font-bold' : 'bg-white text-gray-700 hover:bg-blue-100'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => goToStep(idx + 1)} disabled={idx === steps.length - 1} className="px-3 py-2 rounded-md border bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
            Suivant
          </button>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg min-h-[120px] bg-gray-50">
          <p className="font-semibold text-lg text-blue-700 mb-3">{steps[idx].title}</p>
          <p className="text-gray-800 mb-2">{steps[idx].description}</p>
          <MathDisplay expression={steps[idx].content} block />
        </div>
      </div>
    </div>
  );
}

