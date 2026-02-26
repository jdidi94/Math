import { evaluate, derivative, simplify } from 'mathjs';

export class MathEngine {
  /**
   * Évalue une expression mathématique
   */
  static evaluate(expression: string, scope?: Record<string, number>): number {
    try {
      return evaluate(expression, scope || {});
    } catch (error) {
      throw new Error(`Erreur d'évaluation: ${error}`);
    }
  }

  /**
   * Calcule la dérivée d'une fonction
   */
  static derivative(expression: string, variable: string = 'x'): string {
    try {
      return derivative(expression, variable).toString();
    } catch (error) {
      throw new Error(`Erreur de dérivation: ${error}`);
    }
  }

  /**
   * Simplifie une expression
   */
  static simplify(expression: string): string {
    try {
      return simplify(expression).toString();
    } catch (error) {
      throw new Error(`Erreur de simplification: ${error}`);
    }
  }

  /**
   * Génère des points pour une fonction
   */
  static generateFunctionPoints(
    expression: string,
    min: number,
    max: number,
    steps: number = 100
  ): Array<{ x: number; y: number }> {
    const points: Array<{ x: number; y: number }> = [];
    const step = (max - min) / steps;

    for (let i = 0; i <= steps; i++) {
      const x = min + i * step;
      try {
        const y = evaluate(expression, { x });
        if (isFinite(y)) {
          points.push({ x, y });
        }
      } catch {
        // Ignore les points invalides
      }
    }

    return points;
  }

  /**
   * Calcule l'intégrale approximative (méthode des rectangles)
   */
  static approximateIntegral(
    expression: string,
    a: number,
    b: number,
    n: number = 100
  ): number {
    const h = (b - a) / n;
    let sum = 0;

    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.5) * h;
      try {
        sum += evaluate(expression, { x });
      } catch {
        // Ignore les points invalides
      }
    }

    return sum * h;
  }
}

