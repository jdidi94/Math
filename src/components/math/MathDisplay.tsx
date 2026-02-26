import { InlineMath, BlockMath } from 'react-katex';

interface MathDisplayProps {
  expression: string;
  block?: boolean;
  className?: string;
}

export function MathDisplay({ expression, block = false, className = '' }: MathDisplayProps) {


  // Passe les options KaTeX en ignorant tous les strict-warnings (dont newLineInDisplayMode)
  const katexOptions = { strict: 'ignore' as const };

  if (block) {
    return (
      <div className={`my-4 ${className}`}>
        <BlockMath math={expression} katexOptions={katexOptions} />
      </div>
    );
  }

  return (
    <span className={className}>
      <InlineMath math={expression} katexOptions={katexOptions} />
    </span>
  );
}

