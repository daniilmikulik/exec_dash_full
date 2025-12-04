import { TrendingUp } from 'lucide-react';

export default function TechnicalDebt() {
  // Data points for 6 months
  const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const featureWork = [70, 68, 65, 62, 58, 55];
  const techDebt = [30, 32, 35, 38, 42, 45];

  const maxValue = 100;

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
      <div className="mb-6">
        <h3 className="text-[#262626] mb-2">Technical Debt vs. Value Delivery</h3>
        <p className="text-sm text-[#8C8C8C]">
          Balance between new features and maintenance work
        </p>
      </div>

      {/* Stacked Area Chart */}
      <div className="mb-6">
        <svg width="100%" height="300" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid meet">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((value) => (
            <g key={value}>
              <line
                x1="60"
                y1={250 - (value * 2)}
                x2="780"
                y2={250 - (value * 2)}
                stroke="#E8E8E8"
                strokeWidth="1"
              />
              <text
                x="40"
                y={255 - (value * 2)}
                textAnchor="end"
                className="text-xs fill-[#8C8C8C]"
              >
                {value}%
              </text>
            </g>
          ))}

          {/* X-axis labels */}
          {months.map((month, index) => (
            <text
              key={month}
              x={100 + index * 120}
              y="280"
              textAnchor="middle"
              className="text-xs fill-[#8C8C8C]"
            >
              {month}
            </text>
          ))}

          {/* Feature Work Area (Bottom) */}
          <path
            d={`
              M 100 250
              ${featureWork.map((value, i) => `L ${100 + i * 120} ${250 - value * 2}`).join(' ')}
              L ${100 + (featureWork.length - 1) * 120} 250
              Z
            `}
            fill="url(#featureGradient)"
            opacity="0.8"
          />

          {/* Tech Debt Area (Top) */}
          <path
            d={`
              M 100 ${250 - featureWork[0] * 2}
              ${featureWork.map((value, i) => 
                `L ${100 + i * 120} ${250 - value * 2 - techDebt[i] * 2}`
              ).join(' ')}
              ${featureWork.map((value, i) => 
                `L ${100 + (featureWork.length - 1 - i) * 120} ${250 - featureWork[featureWork.length - 1 - i] * 2}`
              ).join(' ')}
              Z
            `}
            fill="url(#debtGradient)"
            opacity="0.8"
          />

          {/* Feature Work Line */}
          <polyline
            points={featureWork.map((value, i) => `${100 + i * 120},${250 - value * 2}`).join(' ')}
            fill="none"
            stroke="#52C41A"
            strokeWidth="2"
          />

          {/* Tech Debt Line */}
          <polyline
            points={featureWork.map((value, i) => 
              `${100 + i * 120},${250 - value * 2 - techDebt[i] * 2}`
            ).join(' ')}
            fill="none"
            stroke="#E30611"
            strokeWidth="2"
          />

          {/* Data points */}
          {featureWork.map((value, i) => (
            <g key={i}>
              <circle
                cx={100 + i * 120}
                cy={250 - value * 2}
                r="4"
                fill="#52C41A"
              />
              <circle
                cx={100 + i * 120}
                cy={250 - value * 2 - techDebt[i] * 2}
                r="4"
                fill="#E30611"
              />
            </g>
          ))}

          {/* Gradients */}
          <defs>
            <linearGradient id="featureGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#52C41A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#52C41A" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="debtGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E30611" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#E30611" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-8 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#52C41A] rounded" />
          <span className="text-sm text-[#595959]">New Feature Work</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#E30611] rounded" />
          <span className="text-sm text-[#595959]">Bug Fixes / Tech Debt</span>
        </div>
      </div>

      {/* Insight */}
      <div className="p-4 bg-[#FFF7E6] border border-[#FFE7BA] rounded-lg">
        <div className="flex items-start gap-3">
          <TrendingUp size={20} className="text-[#FAAD14] flex-shrink-0" />
          <div>
            <div className="text-sm text-[#262626] mb-1">
              Technical Debt Increasing
            </div>
            <div className="text-xs text-[#595959]">
              Tech debt work has increased by 15% this month (from 30% to 45%). Code quality score reflects this shift. Consider allocating more resources to feature development.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
