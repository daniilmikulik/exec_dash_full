import { AlertTriangle, TrendingDown } from 'lucide-react';

export default function AIActionCenter() {
  return (
    <div className="mb-6 bg-gradient-to-br from-[#FFF1F0] to-[#FFEBE8] border border-[#FFCCC7] rounded-xl p-7">
      <h2 className="text-[#E30611] mb-5">Critical AI Insights</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-[#FFD8D8] rounded-lg p-5">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#FFF1F0] flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={24} className="text-[#E30611]" />
            </div>
            <div className="flex-1">
              <p className="text-[#262626] mb-2">
                Payment Team risk of burnout. Psychological safety dropped by 15%.
              </p>
              <button className="px-4 py-2 bg-[#E30611] text-white rounded-md hover:bg-[#C00510] transition-colors">
                View Recommendations
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#FFD8D8] rounded-lg p-5">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#FFF1F0] flex items-center justify-center flex-shrink-0">
              <TrendingDown size={24} className="text-[#E30611]" />
            </div>
            <div className="flex-1">
              <p className="text-[#262626] mb-2">
                Q3 Goals at risk. 2 Key Results lagging behind.
              </p>
              <button className="px-4 py-2 bg-[#E30611] text-white rounded-md hover:bg-[#C00510] transition-colors">
                Analyze Gap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
