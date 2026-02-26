import type { Exercise } from '../../types/math';
import { ValidationEngine } from '../../utils/validation';
import type { ErrorFeedback } from '../../types/pedagogie';

export class ExerciseValidator {
  /**
   * Valide une réponse d'exercice
   */
  static validate(exercise: Exercise, userAnswer: string): ErrorFeedback {
    if (exercise.type === 'numeric') {
      const correctAnswer = typeof exercise.answer === 'number' 
        ? exercise.answer 
        : parseFloat(exercise.answer);
      
      return ValidationEngine.validateNumeric(
        userAnswer,
        correctAnswer,
        exercise.tolerance
      );
    } else if (exercise.type === 'expression') {
      return ValidationEngine.validateExpression(
        userAnswer,
        exercise.answer.toString(),
        {}
      );
    } else {
      // Multiple choice
      const isCorrect = userAnswer.trim().toLowerCase() === exercise.answer.toString().toLowerCase();
      return {
        isCorrect,
        message: isCorrect 
          ? 'Bravo ! Votre réponse est correcte. ✅'
          : 'Réponse incorrecte. Essayez encore !'
      };
    }
  }

  /**
   * Génère un feedback intelligent basé sur les erreurs communes
   */
  static generateSmartFeedback(
    exercise: Exercise,
    userAnswer: string,
    feedback: ErrorFeedback
  ): ErrorFeedback {
    if (feedback.isCorrect || !exercise.commonErrors) {
      return feedback;
    }

    // Chercher une erreur commune correspondante
    for (const errorPattern of exercise.commonErrors) {
      if (userAnswer.includes(errorPattern)) {
        return {
          ...feedback,
          message: `Erreur fréquente détectée : ${errorPattern}`
        };
      }
    }

    return feedback;
  }
}

