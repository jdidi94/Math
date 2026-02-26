import { evaluate } from 'mathjs';
import type { ErrorFeedback } from '../types/pedagogie';

export class ValidationEngine {
  /**
   * Valide une réponse numérique avec tolérance
   */
  static validateNumeric(
    userAnswer: string | number,
    correctAnswer: number,
    tolerance: number = 0.01
  ): ErrorFeedback {
    const userNum = typeof userAnswer === 'string' ? parseFloat(userAnswer) : userAnswer;
    
    if (isNaN(userNum)) {
      return {
        isCorrect: false,
        message: 'Votre réponse n\'est pas un nombre valide.',
        hint: 'Vérifiez que vous avez bien entré un nombre.'
      };
    }

    const difference = Math.abs(userNum - correctAnswer);
    const isCorrect = difference <= tolerance;

    if (isCorrect) {
      return {
        isCorrect: true,
        message: 'Bravo ! Votre réponse est correcte. ✅'
      };
    } else {
      const direction = userNum > correctAnswer ? 'trop élevée' : 'trop faible';
      return {
        isCorrect: false,
        message: `Votre réponse est ${direction}.`,
        hint: `La réponse attendue est proche de ${correctAnswer.toFixed(2)}.`
      };
    }
  }

  /**
   * Valide une expression mathématique
   */
  static validateExpression(
    userExpression: string,
    correctExpression: string,
    variableScope: Record<string, number> = {}
  ): ErrorFeedback {
    try {
      // Comparer sur plusieurs valeurs de test
      const testValues = [-2, -1, 0, 1, 2];
      let allMatch = true;

      for (const val of testValues) {
        const scope = { ...variableScope, x: val };
        try {
          const userVal = evaluate(userExpression, scope);
          const correctVal = evaluate(correctExpression, scope);
          if (Math.abs(userVal - correctVal) > 0.01) {
            allMatch = false;
            break;
          }
        } catch {
          allMatch = false;
          break;
        }
      }

      if (allMatch) {
        return {
          isCorrect: true,
          message: 'Bravo ! Votre expression est correcte. ✅'
        };
      } else {
        return {
          isCorrect: false,
          message: 'Votre expression n\'est pas équivalente à la réponse attendue.',
          hint: `L'expression attendue est: ${correctExpression}`
        };
      }
    } catch (error) {
      return {
        isCorrect: false,
        message: 'Erreur dans votre expression. Vérifiez la syntaxe.',
        hint: 'Assurez-vous d\'utiliser la bonne notation mathématique.'
      };
    }
  }

  /**
   * Génère un feedback intelligent basé sur l'erreur
   */
  static generateSmartFeedback(
    userAnswer: string,
    _correctAnswer: string | number,
    commonErrors?: Array<{ pattern: string; message: string }>
  ): ErrorFeedback {
    if (commonErrors) {
      for (const error of commonErrors) {
        if (userAnswer.includes(error.pattern)) {
          return {
            isCorrect: false,
            message: error.message,
            hint: 'Vérifiez attentivement cette partie de votre calcul.'
          };
        }
      }
    }

    return {
      isCorrect: false,
      message: 'Réponse incorrecte. Essayez de revoir votre raisonnement.',
      hint: 'Prenez le temps de vérifier chaque étape de votre calcul.'
    };
  }
}

