import { ExerciseCard } from '../../components/exercices/ExerciseCard';
import type { Exercise } from '../../types/math';

const sampleExercises: Exercise[] = [
  {
    id: 'suite-1',
    question: 'Une suite arithmétique a pour premier terme u₀ = 5 et raison r = 3. Quel est le 10ème terme ?',
    answer: 32,
    type: 'numeric',
    tolerance: 0.1,
    hints: ['Utilisez la formule u_n = u₀ + n×r', 'n = 10 dans ce cas'],
    commonErrors: []
  },
  {
    id: 'limite-1',
    question: 'Calculez $\\lim_{x \\to 2} (x^2 + 3x - 1)$',
    answer: 9,
    type: 'numeric',
    tolerance: 0.1,
    hints: ['Remplacez directement x par 2', '2² + 3×2 - 1 = ?'],
    commonErrors: []
  },
  {
    id: 'derivee-1',
    question: 'Quelle est la dérivée de f(x) = x³ ?',
    answer: '3x^2',
    type: 'expression',
    hints: ['Utilisez la règle de la puissance', 'Si f(x) = x^n, alors f\'(x) = n×x^(n-1)'],
    commonErrors: []
  },
  {
    id: 'integrale-1',
    question: 'Calculez $\\int_0^2 x^2 \\, dx$',
    answer: 8/3,
    type: 'numeric',
    tolerance: 0.01,
    hints: ['Trouvez d\'abord une primitive de x²', 'Utilisez le théorème fondamental'],
    commonErrors: []
  }
];

export function Exercices() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Exercices</h1>
        <p className="text-lg text-gray-600">
          Testez vos connaissances avec des exercices interactifs
        </p>
      </div>

      <div className="space-y-6">
        {sampleExercises.map((exercise) => (
          <ExerciseCard 
            key={exercise.id} 
            exercise={exercise}
            chapter="analyse"
          />
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-gray-700">
          💡 <strong>Astuce :</strong> Utilisez les indices si vous êtes bloqué, et n'hésitez pas 
          à afficher la réponse pour comprendre la méthode de résolution.
        </p>
      </div>
    </div>
  );
}

