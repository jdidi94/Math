import type { ErrorFeedback } from '../../types/pedagogie';
import { getErrorsByConcept } from '../../data/commonErrors';

interface SmartErrorFeedbackProps {
  feedback: ErrorFeedback;
  chapter?: string;
  concept?: string;
}

export function SmartErrorFeedback({ feedback, chapter, concept }: SmartErrorFeedbackProps) {
  const commonError = chapter && concept 
    ? getErrorsByConcept(chapter, concept)[0] 
    : feedback.commonError;

  return (
    <div className={`p-4 rounded-lg my-4 ${
      feedback.isCorrect 
        ? 'bg-green-50 border border-green-200' 
        : 'bg-red-50 border border-red-200'
    }`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl">{feedback.isCorrect ? '✅' : '❌'}</span>
        <div className="flex-1">
          <p className={`font-semibold ${
            feedback.isCorrect ? 'text-green-800' : 'text-red-800'
          }`}>
            {feedback.message}
          </p>
          
          {feedback.hint && (
            <p className="mt-2 text-sm text-gray-700">
              💡 {feedback.hint}
            </p>
          )}

          {commonError && !feedback.isCorrect && (
            <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
              <p className="font-semibold text-yellow-900 mb-1">
                Erreur fréquente : {commonError.error}
              </p>
              <p className="text-sm text-yellow-800 mb-2">
                {commonError.explanation}
              </p>
              <p className="text-sm font-medium text-yellow-900">
                Approche correcte : {commonError.correctApproach}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

