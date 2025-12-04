import { DollarSign, Target, TrendingUp, Clock } from 'lucide-react';

export default function PortfolioHealthKPIs() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* Revenue Impact */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#F6FFED] flex items-center justify-center">
            <DollarSign size={24} className="text-[#52C41A]" />
          </div>
          <span className="px-2 py-1 bg-[#F6FFED] text-[#52C41A] text-xs rounded border border-[#B7EB8F]">
            +12% YoY
          </span>
        </div>
        <div className="text-sm text-[#8C8C8C] mb-1">Total Revenue Impact</div>
        <div className="text-3xl text-[#262626]">$4.2M</div>
      </div>

      {/* Product Health Score */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#E6F7FF] flex items-center justify-center">
            <Target size={24} className="text-[#1890FF]" />
          </div>
          <div className="relative w-14 h-14">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke="#E8E8E8"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke="#1890FF"
                strokeWidth="3"
                strokeDasharray={`${(8.1 / 10) * 100}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs text-[#262626]">
              81%
            </div>
          </div>
        </div>
        <div className="text-sm text-[#8C8C8C] mb-1">Avg Product Health Score</div>
        <div className="text-3xl text-[#262626]">8.1/10</div>
      </div>

      {/* Goal Achievement Rate */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#FFF7E6] flex items-center justify-center">
            <TrendingUp size={24} className="text-[#FAAD14]" />
          </div>
          <span className="px-2 py-1 bg-[#FFF1F0] text-[#E30611] text-xs rounded border border-[#FFCCC7]">
            At Risk
          </span>
        </div>
        <div className="text-sm text-[#8C8C8C] mb-1">Goal Achievement (OKR)</div>
        <div className="text-3xl text-[#262626]">68%</div>
      </div>

      {/* Time-to-Market */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#FFF1F0] flex items-center justify-center">
            <Clock size={24} className="text-[#E30611]" />
          </div>
          <span className="px-2 py-1 bg-[#F6FFED] text-[#52C41A] text-xs rounded border border-[#B7EB8F]">
            ↓ 15%
          </span>
        </div>
        <div className="text-sm text-[#8C8C8C] mb-1">Time-to-Market (TTM)</div>
        <div className="text-3xl text-[#262626]">2 Weeks</div>
      </div>
    </div>
  );
}
