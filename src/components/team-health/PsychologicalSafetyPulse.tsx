import { TrendingDown } from 'lucide-react';

export default function PsychologicalSafetyPulse() {
  const score = 72;
  const trendData = [78, 80, 82, 79, 81, 75, 72];
  
  // Calculate gauge arc
  const radius = 80;
  const circumference = Math.PI * radius;
  const scorePercentage = score / 100;
  const dashArray = circumference;
  const dashOffset = circumference * (1 - scorePercentage);

  // Calculate trend line
  const maxTrend = Math.max(...trendData);
  const minTrend = Math.min(...trendData);
  const range = maxTrend - minTrend || 1;

  const trendPoints = trendData
    .map((value, index) => {
      const x = (index / (trendData.length - 1)) * 280;
      const y = 80 - ((value - minTrend) / range) * 60;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-[#262626] mb-1">Psychological Safety Index</h3>
        <p className="text-sm text-[#8C8C8C]">Project Aristotle Framework</p>
      </div>

      {/* Gauge Chart */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <svg width="200" height="120" viewBox="0 0 200 120">
            {/* Background arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#E8E8E8"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Progress arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#E30611"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
            {/* Center text */}
            <text x="100" y="85" textAnchor="middle" className="text-4xl fill-[#262626]">
              {score}
            </text>
            <text x="100" y="105" textAnchor="middle" className="text-sm fill-[#8C8C8C]">
              / 100
            </text>
          </svg>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="mb-6">
        <div className="text-xs text-[#8C8C8C] mb-2 flex items-center gap-2">
          <span>7-Day Trend</span>
          <TrendingDown size={14} className="text-[#E30611]" />
        </div>
        <div className="bg-[#FAFAFA] rounded-lg p-4">
          <svg width="100%" height="80" viewBox="0 0 280 80" preserveAspectRatio="xMidYMid meet">
            {/* Grid lines */}
            {[0, 20, 40, 60, 80].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="280"
                y2={y}
                stroke="#E8E8E8"
                strokeWidth="1"
              />
            ))}
            {/* Trend line */}
            <polyline
              points={trendPoints}
              fill="none"
              stroke="#E30611"
              strokeWidth="2"
            />
            {/* Data points */}
            {trendData.map((value, index) => {
              const x = (index / (trendData.length - 1)) * 280;
              const y = 80 - ((value - minTrend) / range) * 60;
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#E30611"
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Insight */}
      <div className="p-4 bg-[#FFF1F0] border border-[#FFCCC7] rounded-lg">
        <div className="flex gap-3">
          <div className="w-1 bg-[#E30611] rounded-full flex-shrink-0"></div>
          <div>
            <div className="text-sm text-[#262626] mb-1">
              Safety Alert
            </div>
            <div className="text-xs text-[#595959]">
              Safety dropped after last Friday's incident. Team is hesitant to report errors.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
