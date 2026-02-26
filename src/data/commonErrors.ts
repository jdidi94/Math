import type { CommonError } from '../types/pedagogie';

export const commonErrors: CommonError[] = [
  {
    id: 'limit-value-confusion',
    chapter: 'analyse',
    concept: 'limites',
    error: 'Confondre limite et valeur',
    explanation: 'Beaucoup d\'élèves pensent que la limite en un point est égale à la valeur de la fonction en ce point.',
    correctApproach: 'La limite peut exister même si la fonction n\'est pas définie en ce point. Vérifiez le comportement autour du point.'
  },
  {
    id: 'product-derivative',
    chapter: 'analyse',
    concept: 'dérivées',
    error: 'Mauvaise dérivation d\'un produit',
    explanation: 'Erreur fréquente: (fg)\' = f\'g\' au lieu de (fg)\' = f\'g + fg\'',
    correctApproach: 'Utilisez la règle du produit: (fg)\' = f\'g + fg\'. Appliquez-la étape par étape.'
  },
  {
    id: 'ln-rules',
    chapter: 'analyse',
    concept: 'logarithme',
    error: 'Mauvaise utilisation de ln',
    explanation: 'Erreurs courantes: ln(a+b) = ln(a) + ln(b) ou ln(a-b) = ln(a) - ln(b)',
    correctApproach: 'Rappelez-vous: ln(ab) = ln(a) + ln(b) et ln(a/b) = ln(a) - ln(b), mais PAS pour la somme ou différence.'
  },
  {
    id: 'chain-rule',
    chapter: 'analyse',
    concept: 'dérivées',
    error: 'Oublier la règle de la chaîne',
    explanation: 'Pour dériver f(g(x)), il faut multiplier par g\'(x)',
    correctApproach: 'Utilisez la règle de la chaîne: (f(g(x)))\' = f\'(g(x)) × g\'(x)'
  },
  {
    id: 'integral-constant',
    chapter: 'analyse',
    concept: 'intégrales',
    error: 'Oublier la constante d\'intégration',
    explanation: 'Lors de l\'intégration indéfinie, il faut toujours ajouter +C',
    correctApproach: 'N\'oubliez jamais la constante d\'intégration +C dans les intégrales indéfinies.'
  }
];

export const getErrorsByChapter = (chapter: string): CommonError[] => {
  return commonErrors.filter(error => error.chapter === chapter);
};

export const getErrorsByConcept = (chapter: string, concept: string): CommonError[] => {
  return commonErrors.filter(error => error.chapter === chapter && error.concept === concept);
};

