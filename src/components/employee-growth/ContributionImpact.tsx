import { Zap, BookOpen, Shield } from 'lucide-react';

const contributions = [
  {
    id: 1,
    title: 'Reduced API Latency by 20%',
    description: 'Optimized database queries and implemented caching strategy',
    date: 'Nov 28, 2025',
    tag: 'High Impact',
    tagColor: '#E30611',
    tagBg: '#FFF1F0',
    icon: Zap,
    iconColor: '#E30611',
    iconBg: '#FFF1F0',
  },
  {
    id: 2,
    title: 'Conducted Knowledge Sharing Session',
    description: 'Led workshop on microservices architecture for 15 team members',
    date: 'Nov 22, 2025',
    tag: 'Culture',
    tagColor: '#1890FF',
    tagBg: '#E6F7FF',
    icon: BookOpen,
    iconColor: '#1890FF',
    iconBg: '#E6F7FF',
  },
  {
    id: 3,
    title: 'Resolved Critical Incident #402',
    description: 'Fixed payment processing outage within 45 minutes',
    date: 'Nov 15, 2025',
    tag: 'Reliability',
    tagColor: '#52C41A',
    tagBg: '#F6FFED',
    icon: Shield,
    iconColor: '#52C41A',
    iconBg: '#F6FFED',
  },
];

export default function ContributionImpact() {
  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[#E8E8E8]">
        <h3>Recent Value Delivered</h3>
        <p className="text-sm text-[#8C8C8C] mt-1">
          Your impact goes beyond code commits
        </p>
      </div>
      <div className="p-6">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#E8E8E8]"></div>

          {/* Timeline items */}
          <div className="space-y-6">
            {contributions.map((contribution, index) => {
              const Icon = contribution.icon;
              return (
                <div key={contribution.id} className="relative pl-16">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: contribution.iconBg }}
                  >
                    <Icon size={20} color={contribution.iconColor} />
                  </div>

                  {/* Content */}
                  <div className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-lg p-4 hover:border-[#E30611] transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-[#262626] flex-1">
                        {contribution.title}
                      </h4>
                      <span
                        className="px-2 py-1 text-xs rounded ml-2 flex-shrink-0"
                        style={{
                          color: contribution.tagColor,
                          backgroundColor: contribution.tagBg,
                        }}
                      >
                        {contribution.tag}
                      </span>
                    </div>
                    <p className="text-sm text-[#595959] mb-2">
                      {contribution.description}
                    </p>
                    <p className="text-xs text-[#8C8C8C]">
                      {contribution.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
