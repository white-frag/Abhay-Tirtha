import React from 'react';

type Point = { x: string; y: number };

const sampleData: Point[] = [
  { x: '2019-01-01', y: 10 },
  { x: '2019-10-01', y: 6 },
  { x: '2020-01-01', y: 24 },
  { x: '2020-10-01', y: 22 },
  { x: '2021-06-01', y: 18 },
  { x: '2022-01-01', y: 11 },
  { x: '2022-10-01', y: 12 },
  { x: '2023-06-01', y: 3 },
  { x: '2024-01-01', y: 15 },
  { x: '2025-01-01', y: 25 },
];

function getX(n: number, width: number, padding: number) {
  const inner = width - padding * 2;
  return padding + (n / (sampleData.length - 1)) * inner;
}

function getY(value: number, height: number, padding: number, max: number) {
  const inner = height - padding * 2;
  return padding + inner - (value / max) * inner;
}

export default function StyledLineChart({ data = sampleData }: { data?: Point[] }) {
  const width = 900;
  const height = 360;
  const padding = 48;

  const maxY = Math.max(...data.map((d) => d.y));
  const ticks = [0, Math.ceil(maxY / 3), Math.ceil((2 * maxY) / 3), Math.ceil(maxY)];

  const pathD = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i, width, padding)} ${getY(d.y, height, padding, maxY)}`)
    .join(' ');

  return (
    <div className="bg-white rounded-2xl p-6 border border-orange-100 shadow-lg">
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-full h-auto">
          {/* grid lines and y-axis ticks */}
          {ticks.map((t, i) => {
            const y = getY(t, height, padding, maxY);
            return (
              <g key={i}>
                <line
                  x1={padding}
                  x2={width - padding}
                  y1={y}
                  y2={y}
                  stroke="#e6e6e6"
                  strokeWidth={1}
                />
                <text
                  x={padding - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="text-sm"
                  style={{ fontSize: 12, fill: '#6b7280' }}
                >
                  {t}%
                </text>
              </g>
            );
          })}

          {/* x-axis labels */}
          {data.map((d, i) => {
            const x = getX(i, width, padding);
            return (
              <text
                key={i}
                x={x}
                y={height - padding + 28}
                textAnchor="middle"
                style={{ fontSize: 12, fill: '#374151' }}
              >
                {new Date(d.x).getFullYear()}
              </text>
            );
          })}

          {/* axes lines */}
          <line x1={padding} x2={padding} y1={padding} y2={height - padding} stroke="#f3f4f6" strokeWidth={1} />
          <line x1={padding} x2={width - padding} y1={height - padding} y2={height - padding} stroke="#111827" strokeWidth={0.5} opacity={0.05} />

          {/* the line */}
          <path d={pathD} fill="none" stroke="#7c3aed" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />

          {/* accent marker bubble (like fundraising percentage badge) */}
          <g>
            {/* compute position of last point */}
            {(() => {
              const lastIndex = data.length - 1;
              const cx = getX(lastIndex, width, padding);
              const cy = getY(data[lastIndex].y, height, padding, maxY) - 18;
              return (
                <foreignObject x={cx - 36} y={cy} width={72} height={28} style={{ overflow: 'visible' }}>
                  <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center justify-center shadow-lg" style={{ fontSize: 12 }}>
                    {data[lastIndex].y}%
                  </div>
                </foreignObject>
              );
            })()}
          </g>
        </svg>
      </div>
        <div className="mt-4 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Quarter</p>
            <p className="text-lg font-bold text-orange-600">Timeline</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-gray-900">{maxY}%</p>
          </div>
        </div>
    </div>
  );
}
