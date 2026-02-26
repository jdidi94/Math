import { MathDisplay } from '../MathDisplay';

export function PrimitivesUsuelles() {
  const primitives = [
    { func: 'k', primitive: 'kx + C' },
    { func: 'x^n', primitive: '\\frac{x^{n+1}}{n+1} + C', condition: 'n \\neq -1' },
    { func: '\\frac{1}{x}', primitive: '\\ln|x| + C', condition: 'x \\neq 0' },
    { func: 'e^x', primitive: 'e^x + C' },
    { func: '\\ln(x)', primitive: 'x\\ln(x) - x + C', condition: 'x > 0' },
    { func: '\\cos(x)', primitive: '\\sin(x) + C' },
    { func: '\\sin(x)', primitive: '-\\cos(x) + C' },
    { func: '\\frac{1}{\\cos^2(x)}', primitive: '\\tan(x) + C' },
    { func: '\\frac{1}{\\sin^2(x)}', primitive: '-\\cot(x) + C' },
    { func: '\\frac{1}{\\sqrt{1-x^2}}', primitive: '\\arcsin(x) + C' },
    { func: '\\frac{1}{1+x^2}', primitive: '\\arctan(x) + C' },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Primitives des fonctions usuelles</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="border-b-2 p-4 text-gray-600">Fonction f(x)</th>
              <th className="border-b-2 p-4 text-gray-600">Primitive F(x)</th>
              <th className="border-b-2 p-4 text-gray-600">Condition</th>
            </tr>
          </thead>
          <tbody>
            {primitives.map((p, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border-b p-4">
                  <MathDisplay expression={p.func} />
                </td>
                <td className="border-b p-4">
                  <MathDisplay expression={p.primitive} />
                </td>
                <td className="border-b p-4">
                  {p.condition && <MathDisplay expression={p.condition} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

