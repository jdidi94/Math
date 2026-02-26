import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DataPoint {
  x: number;
  y: number;
  label?: string;
}

interface InteractiveGraphProps {
  data: DataPoint[];
  functions?: Array<{
    data: DataPoint[];
    label: string;
    color: string;
  }>;
  title?: string;
  xLabel?: string;
  yLabel?: string;
}

export function InteractiveGraph({ 
  data, 
  functions = [], 
  title, 
  xLabel = 'x', 
  yLabel = 'y' 
}: InteractiveGraphProps) {
  // Convertir les données au format Recharts
  const chartData = data.map(point => ({
    x: point.x,
    y: point.y,
    ...functions.reduce((acc, func, idx) => {
      const funcPoint = func.data.find(p => Math.abs(p.x - point.x) < 0.01);
      return { ...acc, [`y${idx}`]: funcPoint?.y };
    }, {})
  }));

  return (
    <div className="w-full h-96 p-4 bg-white rounded-lg shadow-md">
      {title && <h3 className="text-lg font-semibold mb-4 text-center">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="x" 
            label={{ value: xLabel, position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            label={{ value: yLabel, angle: -90, position: 'insideLeft' }}
          />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="y" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={false}
            name="Fonction"
          />
          {functions.map((func, idx) => (
            <Line
              key={idx}
              type="monotone"
              dataKey={`y${idx}`}
              stroke={func.color}
              strokeWidth={2}
              dot={false}
              name={func.label}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

