import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function StrategyGoals() {
  const okrs = [
    { title: 'Increase User Retention', progress: 80, status: 'on-track' },
    { title: 'Launch 4K Support', progress: 40, status: 'at-risk' },
    { title: 'Expand Content Library', progress: 65, status: 'on-track' },
  ];

  const roadmapSteps = [
    { version: 'v2.1', status: 'deployed', date: 'Oct 15', risk: false },
    { version: 'v2.2', status: 'testing', date: 'Nov 30', risk: true },
    { version: 'v2.3', status: 'planned', date: 'Dec 20', risk: false },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Left Panel: OKR Progress */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <h3 className="text-[#262626] mb-6">Q3 Strategic Goals</h3>
        
        <div className="space-y-6">
          {okrs.map((okr, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#262626]">{okr.title}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#595959]">{okr.progress}%</span>
                  {okr.status === 'at-risk' && (
                    <AlertTriangle size={16} className="text-[#FAAD14]" />
                  )}
                </div>
              </div>
              <div className="h-3 bg-[#E8E8E8] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    okr.status === 'at-risk'
                      ? 'bg-gradient-to-r from-[#FAAD14] to-[#FFD666]'
                      : 'bg-gradient-to-r from-[#52C41A] to-[#73D13D]'
                  }`}
                  style={{ width: `${okr.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-[#FFF7E6] border border-[#FFE7BA] rounded-lg">
          <div className="flex gap-2">
            <AlertTriangle size={18} className="text-[#FAAD14] flex-shrink-0 mt-0.5" />
            <div className="text-sm text-[#595959]">
              <span className="text-[#262626]">1 goal at risk:</span> 4K Support feature needs acceleration to meet Q3 deadline.
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Roadmap Health */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <h3 className="text-[#262626] mb-6">Roadmap Health</h3>
        
        <div className="space-y-6">
          {roadmapSteps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-start gap-4">
                {/* Timeline Dot */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                      step.status === 'deployed'
                        ? 'bg-[#F6FFED] border-[#52C41A]'
                        : step.status === 'testing'
                        ? 'bg-[#E6F7FF] border-[#1890FF]'
                        : 'bg-[#FAFAFA] border-[#D9D9D9]'
                    }`}
                  >
                    {step.status === 'deployed' && (
                      <CheckCircle size={20} className="text-[#52C41A]" />
                    )}
                    {step.status === 'testing' && (
                      <Clock size={20} className="text-[#1890FF]" />
                    )}
                    {step.status === 'planned' && (
                      <div className="w-2 h-2 rounded-full bg-[#8C8C8C]" />
                    )}
                  </div>
                  {index < roadmapSteps.length - 1 && (
                    <div className="w-0.5 h-16 bg-[#E8E8E8] my-1" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#262626]">{step.version}</span>
                    <span className="text-xs text-[#8C8C8C]">{step.date}</span>
                  </div>
                  <div className="mb-2">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        step.status === 'deployed'
                          ? 'bg-[#F6FFED] text-[#52C41A] border border-[#B7EB8F]'
                          : step.status === 'testing'
                          ? 'bg-[#E6F7FF] text-[#1890FF] border border-[#91D5FF]'
                          : 'bg-[#FAFAFA] text-[#8C8C8C] border border-[#D9D9D9]'
                      }`}
                    >
                      {step.status.charAt(0).toUpperCase() + step.status.slice(1)}
                    </span>
                  </div>
                  
                  {step.risk && (
                    <div className="p-3 bg-[#FFF1F0] border border-[#FFCCC7] rounded-lg flex items-start gap-2">
                      <AlertTriangle size={16} className="text-[#E30611] flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-[#595959]">
                        <span className="text-[#E30611]">High risk of delay</span> due to QA bottleneck. 3 critical bugs pending resolution.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
