import { TrendingUp } from 'lucide-react';

export default function BusinessVitality() {
  const mrrData = [95, 102, 108, 115, 118, 120];
  const maxMRR = Math.max(...mrrData);
  const minMRR = Math.min(...mrrData);
  const rangeMRR = maxMRR - minMRR || 1;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Card 1: Financials */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="mb-4">
          <div className="text-sm text-[#8C8C8C] mb-2">Monthly Recurring Revenue</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl text-[#262626]">₽120M</span>
            <span className="text-sm text-[#52C41A]">+12%</span>
          </div>
        </div>
        
        {/* Bar Chart */}
        <div className="flex items-end justify-between gap-1 h-24">
          {mrrData.map((value, index) => {
            const height = ((value - minMRR) / rangeMRR) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col justify-end">
                <div
                  className="bg-gradient-to-t from-[#E30611] to-[#FF6B6B] rounded-t transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex justify-between mt-2 text-xs text-[#8C8C8C]">
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
          <span>Oct</span>
          <span>Nov</span>
        </div>
      </div>

      {/* Card 2: User Base */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="mb-4">
          <div className="text-sm text-[#8C8C8C] mb-2">MAU (Active Users)</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl text-[#262626]">4.5M</span>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#595959]">vs Target (4.3M)</span>
            <span className="text-[#52C41A]">+5%</span>
          </div>
          <div className="h-3 bg-[#E8E8E8] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#52C41A] to-[#73D13D] rounded-full"
              style={{ width: '105%' }}
            />
          </div>
        </div>

        <div className="p-3 bg-[#F6FFED] border border-[#B7EB8F] rounded-lg flex items-center gap-2">
          <TrendingUp size={16} className="text-[#52C41A]" />
          <span className="text-xs text-[#52C41A]">Above target by 200K users</span>
        </div>
      </div>

      {/* Card 3: Customer Love */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
        <div className="mb-4">
          <div className="text-sm text-[#8C8C8C] mb-2">App Store Rating</div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-3xl text-[#262626]">4.8</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-2xl text-[#FAAD14]">
                  {star <= 4 ? '★' : star === 5 ? '★' : '☆'}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sentiment Breakdown */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-20 text-xs text-[#595959]">Positive</div>
            <div className="flex-1 h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
              <div className="h-full bg-[#52C41A] rounded-full" style={{ width: '82%' }} />
            </div>
            <div className="w-10 text-xs text-[#595959] text-right">82%</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 text-xs text-[#595959]">Neutral</div>
            <div className="flex-1 h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
              <div className="h-full bg-[#1890FF] rounded-full" style={{ width: '12%' }} />
            </div>
            <div className="w-10 text-xs text-[#595959] text-right">12%</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 text-xs text-[#595959]">Negative</div>
            <div className="flex-1 h-2 bg-[#E8E8E8] rounded-full overflow-hidden">
              <div className="h-full bg-[#E30611] rounded-full" style={{ width: '6%' }} />
            </div>
            <div className="w-10 text-xs text-[#595959] text-right">6%</div>
          </div>
        </div>

        <div className="text-xs text-[#8C8C8C]">
          Based on 45,230 reviews
        </div>
      </div>
    </div>
  );
}
