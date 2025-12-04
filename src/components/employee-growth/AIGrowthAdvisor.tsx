import { TrendingUp, AlertCircle, Users } from 'lucide-react';

const actionCards = [
  {
    id: 1,
    type: 'skill-gap',
    icon: TrendingUp,
    iconBg: '#E6F7FF',
    iconColor: '#1890FF',
    title: 'Skill Gap Detected',
    description: 'To reach Staff Engineer, improve System Design.',
    cta: 'Enroll in Architecture Course',
    ctaBg: '#1890FF',
  },
  {
    id: 2,
    type: 'wellbeing',
    icon: AlertCircle,
    iconBg: '#FFF7E6',
    iconColor: '#FAAD14',
    title: 'Well-being Alert',
    description: 'You have high code review load.',
    cta: 'Set Focus Time',
    ctaBg: '#FAAD14',
  },
  {
    id: 3,
    type: 'mentorship',
    icon: Users,
    iconBg: '#F6FFED',
    iconColor: '#52C41A',
    title: 'Mentorship Opportunity',
    description: 'Junior dev Sarah needs help with Python.',
    cta: 'Schedule 1:1',
    ctaBg: '#52C41A',
  },
];

export default function AIGrowthAdvisor() {
  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[#E8E8E8]">
        <h3>Recommended Next Steps</h3>
        <p className="text-sm text-[#8C8C8C] mt-1">AI Generated</p>
      </div>
      <div className="p-6 space-y-4">
        {actionCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="p-4 border border-[#E8E8E8] rounded-lg hover:border-[#E30611] transition-colors"
            >
              <div className="flex gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: card.iconBg }}
                >
                  <Icon size={24} color={card.iconColor} />
                </div>
                <div className="flex-1">
                  <h4 className="text-[#262626] mb-2">{card.title}</h4>
                  <p className="text-sm text-[#595959] mb-3">
                    {card.description}
                  </p>
                  <button
                    className="px-4 py-2 text-white text-sm rounded-md hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: card.ctaBg }}
                  >
                    {card.cta}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
