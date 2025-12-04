import { Heart } from 'lucide-react';

export default function EmployeeHeroCard() {
  return (
    <div className="bg-white border-2 border-transparent rounded-xl overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #E30611 0%, #FF6B6B 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
      }}
    >
      <div className="p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1621388840627-a6909154b1f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBlbmdpbmVlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjQ4MzczMTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Alex Chen"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#52C41A] rounded-full border-4 border-white flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-[#262626] mb-2">Alex Chen</h1>
            <p className="text-[#595959] mb-4">Senior Backend Engineer</p>
            
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-gradient-to-r from-[#FFF1F0] to-[#FFEBE8] text-[#E30611] text-sm rounded-full border border-[#FFCCC7]">
                PaintDrip Expert
              </span>
              <span className="px-3 py-1 bg-[#F6FFED] text-[#52C41A] text-sm rounded-full border border-[#B7EB8F]">
                Mentor
              </span>
              <span className="px-3 py-1 bg-[#E6F7FF] text-[#1890FF] text-sm rounded-full border border-[#91D5FF]">
                DORA Champion
              </span>
            </div>
          </div>

          {/* Job Satisfaction Score */}
          <div className="flex-shrink-0 text-center p-6 bg-[#FFF1F0] rounded-xl border border-[#FFCCC7]">
            <div className="text-sm text-[#8C8C8C] mb-2">Job Satisfaction</div>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Heart size={28} fill="#E30611" className="text-[#E30611]" />
              <span className="text-3xl text-[#262626]">4.5</span>
              <span className="text-xl text-[#8C8C8C]">/5</span>
            </div>
            <div className="text-xs text-[#52C41A]">+0.3 this quarter</div>
          </div>
        </div>
      </div>
    </div>
  );
}