import { TrendingUp } from 'lucide-react';

export default function ProductHeader() {
  const trendData = [8.5, 8.7, 8.9, 9.0, 9.1, 9.2];
  
  const maxTrend = Math.max(...trendData);
  const minTrend = Math.min(...trendData);
  const range = maxTrend - minTrend || 1;

  const trendPoints = trendData
    .map((value, index) => {
      const x = (index / (trendData.length - 1)) * 80;
      const y = 40 - ((value - minTrend) / range) * 30;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left: Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[#E30611] to-[#FF6B6B] rounded-xl flex items-center justify-center text-white text-xl">
            K
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-[#262626]">MTS KION</h1>
              <span className="px-3 py-1 bg-[#F6FFED] text-[#52C41A] text-sm rounded-full border border-[#B7EB8F]">
                Growth Stage
              </span>
            </div>
            <p className="text-sm text-[#8C8C8C]">Video Streaming Platform</p>
          </div>
        </div>

        {/* Middle: Owner Profile */}
        <div className="flex items-center gap-3 px-6 py-3 bg-[#FAFAFA] rounded-lg border border-[#E8E8E8]">
          <img
            src="https://images.unsplash.com/photo-1759593218431-6f1585bc14de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3dvbWFuJTIwZXhlY3V0aXZlfGVufDF8fHx8MTc2NDc3MjYyMnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Anna K."
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="text-xs text-[#8C8C8C]">Product Owner</div>
            <div className="text-sm text-[#262626]">Anna K., CPO</div>
          </div>
        </div>

        {/* Right: Impact Score */}
        <div className="px-6 py-4 bg-gradient-to-br from-[#FFF1F0] to-[#FFEBE8] rounded-xl border border-[#FFCCC7]">
          <div className="text-xs text-[#8C8C8C] mb-1">Overall Impact Score</div>
          <div className="flex items-center gap-4">
            <div className="text-4xl text-[#E30611]">9.2</div>
            <div className="flex flex-col items-end">
              <svg width="80" height="40" viewBox="0 0 80 40">
                <polyline
                  points={trendPoints}
                  fill="none"
                  stroke="#52C41A"
                  strokeWidth="2"
                />
              </svg>
              <div className="flex items-center gap-1 text-xs text-[#52C41A]">
                <TrendingUp size={12} />
                <span>+0.7 this quarter</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}