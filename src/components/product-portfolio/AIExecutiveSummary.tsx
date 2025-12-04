import { Lightbulb, Users } from 'lucide-react';

export default function AIExecutiveSummary() {
  return (
    <div className="bg-gradient-to-br from-[#FFF1F0] to-[#FFEBE8] border-2 border-[#E30611] rounded-xl p-6 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#E30611] rounded-xl flex items-center justify-center flex-shrink-0">
          <Lightbulb size={24} className="text-white" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-[#E30611]">AI Executive Summary</h3>
            <span className="px-2 py-1 bg-white text-[#E30611] text-xs rounded border border-[#FFCCC7]">
              High Priority
            </span>
          </div>
          
          <div className="bg-white rounded-lg p-5 mb-4">
            <div className="mb-4">
              <h4 className="text-[#262626] mb-2">Critical Path Issue Detected</h4>
              <p className="text-sm text-[#595959] leading-relaxed">
                The <span className="text-[#E30611]">'4K Support'</span> feature is blocking the Q3 Goal achievement. 
                Current progress is at 40%, with only 3 weeks remaining in the quarter. At the current velocity, 
                the feature will miss the deadline by approximately 2 weeks.
              </p>
            </div>

            <div className="p-4 bg-[#F6FFED] border border-[#B7EB8F] rounded-lg">
              <div className="flex items-start gap-3">
                <Users size={20} className="text-[#52C41A] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm text-[#262626] mb-2">
                    Recommended Action
                  </div>
                  <p className="text-xs text-[#595959] mb-3">
                    Reallocate <strong>2 senior engineers</strong> from the 'Legacy Maintenance' squad 
                    to the 'Media Core' squad to accelerate 4K implementation. This will increase velocity 
                    by 60% and ensure on-time delivery.
                  </p>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-[#E30611] text-white text-sm rounded-lg hover:bg-[#C00510] transition-colors">
                      Create Action Plan
                    </button>
                    <button className="px-4 py-2 bg-white text-[#E30611] text-sm rounded-lg border border-[#E30611] hover:bg-[#FFF1F0] transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-3">
              <div className="text-xs text-[#8C8C8C] mb-1">Impact if delayed</div>
              <div className="text-lg text-[#E30611]">-15%</div>
              <div className="text-xs text-[#8C8C8C]">Q3 Goal Achievement</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="text-xs text-[#8C8C8C] mb-1">Resources needed</div>
              <div className="text-lg text-[#262626]">2</div>
              <div className="text-xs text-[#8C8C8C]">Senior Engineers</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="text-xs text-[#8C8C8C] mb-1">Est. completion</div>
              <div className="text-lg text-[#52C41A]">Dec 15</div>
              <div className="text-xs text-[#8C8C8C]">With reallocation</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
