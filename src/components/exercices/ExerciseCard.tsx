import { useForm } from 'react-hook-form';
import { useState } from 'react';
import type { Exercise } from '../../types/math';
import { ValidationEngine } from '../../utils/validation';
import { SmartErrorFeedback } from '../pedagogie/SmartErrorFeedback';
import { MathDisplay } from '../math/MathDisplay';

interface ExerciseFormValues {
  answer: string;
}

interface ExerciseCardProps {
  exercise: Exercise;
  chapter?: string;
  concept?: string;
}

export function ExerciseCard({ exercise, chapter, concept }: ExerciseCardProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<ExerciseFormValues>();
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string; hint?: string } | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const onSubmit = (data: ExerciseFormValues) => {
    let result;
    
    if (exercise.type === 'numeric') {
      result = ValidationEngine.validateNumeric(
        data.answer,
        typeof exercise.answer === 'number' ? exercise.answer : parseFloat(exercise.answer),
        exercise.tolerance
      );
    } else {
      result = ValidationEngine.validateExpression(
        data.answer,
        exercise.answer.toString(),
        {}
      );
    }

    setFeedback(result);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="mb-4">
        <h3 className="text-xl font-semibold mb-2">Exercice</h3>
        <div className="text-gray-700">
          {exercise.question.includes('$') ? (
            <MathDisplay expression={exercise.question.replace(/\$/g, '')} block />
          ) : (
            <p>{exercise.question}</p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Votre réponse :
          </label>
          <input
            type="text"
            {...register('answer', { required: 'Veuillez entrer une réponse' })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Entrez votre réponse"
          />
          {errors.answer && (
            <p className="mt-1 text-sm text-red-600">{errors.answer.message as string}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Vérifier
          </button>
          <button
            type="button"
            onClick={() => setShowAnswer(!showAnswer)}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
          >
            {showAnswer ? 'Masquer' : 'Afficher'} la réponse
          </button>
        </div>
      </form>

      {feedback && (
        <div className="mt-4">
          <SmartErrorFeedback 
            feedback={feedback} 
            chapter={chapter}
            concept={concept}
          />
        </div>
      )}

      {showAnswer && (
        <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
          <p className="text-sm font-semibold text-blue-900 mb-1">Réponse :</p>
          {typeof exercise.answer === 'string' && exercise.answer.includes('$') ? (
            <MathDisplay expression={exercise.answer.replace(/\$/g, '')} block />
          ) : (
            <p className="text-blue-800">{exercise.answer}</p>
          )}
        </div>
      )}

      {exercise.hints && exercise.hints.length > 0 && (
        <div className="mt-4">
          <details className="cursor-pointer">
            <summary className="text-sm font-medium text-gray-700">💡 Indices</summary>
            <ul className="mt-2 space-y-1 text-sm text-gray-600 list-disc list-inside">
              {exercise.hints.map((hint, idx) => (
                <li key={idx}>{hint}</li>
              ))}
            </ul>
          </details>
        </div>
      )}
    </div>
  );
}

