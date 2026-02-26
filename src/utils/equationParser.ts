export interface EquationPart {
  type: 'constant' | 'variable' | 'operator' | 'function';
  value: string;
  description: string;
}

export class EquationParser {
  /**
   * Décompose une équation en ses parties
   */
  static parse(equation: string): EquationPart[] {
    const parts: EquationPart[] = [];
    
    // Regex pour identifier les différents éléments
    const constantPattern = /\b\d+(\.\d+)?\b/g;
    const variablePattern = /\b[a-z]\b/gi;
    const operatorPattern = /[+\-*/=^]/g;
    const functionPattern = /\b(sin|cos|tan|ln|log|exp|sqrt)\b/gi;

    // Extraire les constantes
    let match;
    while ((match = constantPattern.exec(equation)) !== null) {
      parts.push({
        type: 'constant',
        value: match[0],
        description: `Constante numérique: ${match[0]}`
      });
    }

    // Extraire les variables
    variablePattern.lastIndex = 0;
    while ((match = variablePattern.exec(equation)) !== null) {
      if (!['sin', 'cos', 'tan', 'ln', 'log', 'exp'].includes(match[0].toLowerCase())) {
        parts.push({
          type: 'variable',
          value: match[0],
          description: `Variable: ${match[0]}`
        });
      }
    }

    // Extraire les opérateurs
    operatorPattern.lastIndex = 0;
    while ((match = operatorPattern.exec(equation)) !== null) {
      const operatorDescriptions: Record<string, string> = {
        '+': 'Addition',
        '-': 'Soustraction',
        '*': 'Multiplication',
        '/': 'Division',
        '=': 'Égalité',
        '^': 'Puissance'
      };
      parts.push({
        type: 'operator',
        value: match[0],
        description: operatorDescriptions[match[0]] || `Opérateur: ${match[0]}`
      });
    }

    // Extraire les fonctions
    functionPattern.lastIndex = 0;
    while ((match = functionPattern.exec(equation)) !== null) {
      const functionDescriptions: Record<string, string> = {
        'sin': 'Sinus',
        'cos': 'Cosinus',
        'tan': 'Tangente',
        'ln': 'Logarithme népérien',
        'log': 'Logarithme',
        'exp': 'Exponentielle',
        'sqrt': 'Racine carrée'
      };
      parts.push({
        type: 'function',
        value: match[0],
        description: functionDescriptions[match[0].toLowerCase()] || `Fonction: ${match[0]}`
      });
    }

    return parts;
  }

  /**
   * Explique une équation de manière simple
   */
  static explain(equation: string): string {
    const parts = this.parse(equation);
    const explanations: string[] = [];

    parts.forEach(part => {
      explanations.push(part.description);
    });

    return explanations.join('. ');
  }
}

