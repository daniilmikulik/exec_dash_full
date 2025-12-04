import { AlertTriangle, Lightbulb } from 'lucide-react';

export default function AIStrategicInsights() {
  const investmentData = [
    { category: 'Legacy Maintenance', value: 40, color: '#E30611' },
    { category: 'Feature Development', value: 35, color: '#1890FF' },
    { category: 'Innovation', value: 15, color: '#52C41A' },
    { category: 'Technical Debt', value: 10, color: '#FAAD14' },
  ];

  const total = investmentData.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;

  const pieSlices = investmentData.map((item) => {
    const sliceAngle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = 100 + 80 * Math.cos(startRad);
    const y1 = 100 + 80 * Math.sin(startRad);
    const x2 = 100 + 80 * Math.cos(endRad);
    const y2 = 100 + 80 * Math.sin(endRad);

    const largeArc = sliceAngle > 180 ? 1 : 0;

    const path = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;

    return { path, color: item.color, percentage: item.value };
  });

  // Gantt chart data
  const ganttItems = [
    { name: 'MTS Bank', start: 0, duration: 40, color: '#52C41A' },
    { name: 'MTS ID', start: 30, duration: 45, color: '#E30611', conflict: true },
    { name: 'Fintech', start: 50, duration: 35, color: '#E30611', conflict: true },
    { name: 'Cloud AI', start: 70, duration: 30, color: '#1890FF' },
  ];

  return (
    <div className="bg-gradient-to-br from-[#F5F7FA] to-[#E8EBF0] border border-[#D9D9D9] rounded-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <Lightbulb size={24} className="text-[#E30611]" />
        <h3 className="text-[#262626]">AI Strategic Insights</h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left Panel - Roadmap Risk */}
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={20} className="text-[#E30611]" />
            <h4 className="text-[#262626]">Roadmap Risk Analysis</h4>
          </div>

          {/* Simplified Gantt Chart */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-xs text-[#8C8C8C]">
              <span className="w-24">Q4 2025</span>
              <div className="flex-1 flex items-center">
                <span className="flex-1 text-center">Nov</span>
                <span className="flex-1 text-center">Dec</span>
                <span className="flex-1 text-center">Jan</span>
              </div>
            </div>
            {ganttItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="w-24 text-sm text-[#595959]">{item.name}</span>
                <div className="flex-1 relative h-8 bg-[#F5F5F5] rounded">
                  <div
                    className={`absolute h-full rounded ${
                      item.conflict
                        ? 'bg-[#E30611] border-2 border-[#FFCCC7]'
                        : ''
                    }`}
                    style={{
                      left: `${item.start}%`,
                      width: `${item.duration}%`,
                      backgroundColor: item.conflict ? '#E30611' : item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI Alert */}
          <div className="p-4 bg-[#FFF1F0] border border-[#FFCCC7] rounded-lg">
            <div className="flex gap-3">
              <AlertTriangle size={20} className="text-[#E30611] flex-shrink-0" />
              <div>
                <div className="text-sm text-[#262626] mb-1">
                  Deployment conflict detected
                </div>
                <div className="text-xs text-[#595959]">
                  'MTS ID' and 'Fintech' releases overlap in deployment window. Risk of infrastructure bottleneck.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Investment Alignment */}
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb size={20} className="text-[#1890FF]" />
            <h4 className="text-[#262626]">Investment Alignment</h4>
          </div>

          {/* Pie Chart */}
          <div className="flex flex-col items-center mb-6">
            <svg width="200" height="200" viewBox="0 0 200 200" className="mb-4">
              {pieSlices.map((slice, index) => (
                <path
                  key={index}
                  d={slice.path}
                  fill={slice.color}
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
              <circle cx="100" cy="100" r="45" fill="white" />
              <text
                x="100"
                y="95"
                textAnchor="middle"
                className="text-xs fill-[#8C8C8C]"
              >
                Backlog
              </text>
              <text
                x="100"
                y="110"
                textAnchor="middle"
                className="text-xs fill-[#8C8C8C]"
              >
                Strategy
              </text>
            </svg>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-3 w-full">
              {investmentData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1">
                    <div className="text-xs text-[#595959]">{item.category}</div>
                    <div className="text-sm text-[#262626]">{item.value}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insight */}
          <div className="p-4 bg-[#FFF7E6] border border-[#FFE7BA] rounded-lg">
            <div className="flex gap-3">
              <AlertTriangle size={20} className="text-[#FAAD14] flex-shrink-0" />
              <div>
                <div className="text-sm text-[#262626] mb-1">
                  Warning: High legacy maintenance overhead
                </div>
                <div className="text-xs text-[#595959] mb-2">
                  40% of engineering effort on legacy. Recommended: Shift 20% to innovation features.
                </div>
                <button className="px-3 py-1 bg-[#FAAD14] text-white text-xs rounded hover:opacity-90 transition-opacity">
                  View Optimization Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
