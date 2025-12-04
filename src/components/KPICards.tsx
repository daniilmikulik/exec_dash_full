import { ArrowDown, Minus, CheckCircle, Target } from 'lucide-react';

const kpiData = [
  {
    title: 'Time to Value',
    value: '12 days',
    trend: 'down',
    trendColor: '#52C41A',
    icon: ArrowDown,
    sparklineData: [25, 22, 28, 21, 18, 15, 12],
  },
  {
    title: 'Team Health Index',
    value: '7.8/10',
    trend: 'neutral',
    trendColor: '#8C8C8C',
    icon: Minus,
    sparklineData: [7.2, 7.5, 7.8, 7.6, 7.9, 7.7, 7.8],
  },
  {
    title: 'DORA Deployment Freq',
    value: 'Elite',
    subtitle: 'On demand',
    trend: 'up',
    trendColor: '#52C41A',
    icon: CheckCircle,
    sparklineData: [60, 70, 85, 90, 88, 92, 95],
  },
  {
    title: 'Skill Coverage',
    value: '85%',
    subtitle: 'PaintDrip profile',
    trend: 'neutral',
    trendColor: '#8C8C8C',
    icon: Target,
    sparklineData: [78, 80, 82, 84, 83, 85, 85],
  },
];

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg
      width="100%"
      height="40"
      className="mt-3"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {kpiData.map((kpi, index) => {
        const TrendIcon = kpi.icon;
        return (
          <div
            key={index}
            className="bg-white border border-[#E8E8E8] rounded-xl p-6"
          >
            <div className="mb-2">
              <div className="text-sm text-[#8C8C8C] mb-2">{kpi.title}</div>
              <div className="flex items-baseline gap-2">
                <span className="text-[28px] text-[#262626]">{kpi.value}</span>
                <TrendIcon size={20} color={kpi.trendColor} />
              </div>
              {kpi.subtitle && (
                <div className="text-xs text-[#8C8C8C] mt-1">
                  {kpi.subtitle}
                </div>
              )}
            </div>
            <MiniSparkline data={kpi.sparklineData} color={kpi.trendColor} />
          </div>
        );
      })}
    </div>
  );
}
