import { Settings, Users, BarChart3, Stethoscope } from 'lucide-react';

const prescriptions = [
  {
    id: 1,
    category: 'Process',
    icon: Settings,
    iconBg: '#E6F7FF',
    iconColor: '#1890FF',
    title: 'High Failure Rate Detected',
    description: 'Change failure rate at 18%. Suggest implementing Feature Flags to reduce production incidents.',
    action: 'Create Jira Task',
    actionColor: '#1890FF',
  },
  {
    id: 2,
    category: 'People',
    icon: Users,
    iconBg: '#FFF1F0',
    iconColor: '#E30611',
    title: 'Trust Issues Detected',
    description: 'Psychological safety score dropped. Schedule a blameless post-mortem to rebuild team confidence.',
    action: 'Book Meeting',
    actionColor: '#E30611',
  },
  {
    id: 3,
    category: 'Capacity',
    icon: BarChart3,
    iconBg: '#FFF7E6',
    iconColor: '#FAAD14',
    title: 'Team Overcommitted',
    description: 'Spillover risk is 90%. Current velocity suggests 4 stories will not complete this sprint.',
    action: 'Review Backlog',
    actionColor: '#FAAD14',
  },
];

export default function AITeamDoctor() {
  return (
    <div className="bg-gradient-to-br from-[#F5F7FA] to-[#E8EBF0] border border-[#D9D9D9] rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-white border border-[#E8E8E8] flex items-center justify-center">
          <Stethoscope size={24} className="text-[#E30611]" />
        </div>
        <div>
          <h3 className="text-[#262626]">AI Team Doctor</h3>
          <p className="text-sm text-[#8C8C8C]">Prescriptive Actions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {prescriptions.map((prescription) => {
          const Icon = prescription.icon;
          return (
            <div
              key={prescription.id}
              className="bg-white border border-[#E8E8E8] rounded-xl p-5 hover:border-[#E30611] transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: prescription.iconBg }}
                >
                  <Icon size={24} style={{ color: prescription.iconColor }} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-[#8C8C8C] mb-1">
                    {prescription.category}
                  </div>
                  <div className="text-sm text-[#262626] mb-2">
                    {prescription.title}
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-[#595959] mb-4 leading-relaxed">
                {prescription.description}
              </p>
              
              <button
                className="w-full px-4 py-2 text-white text-sm rounded-lg hover:opacity-90 transition-opacity"
                style={{ backgroundColor: prescription.actionColor }}
              >
                {prescription.action}
              </button>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-6 p-4 bg-white border border-[#E8E8E8] rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#F6FFED] flex items-center justify-center">
              <span className="text-xl">✓</span>
            </div>
            <div>
              <div className="text-sm text-[#262626]">Team Health Score</div>
              <div className="text-xs text-[#8C8C8C]">Based on 12 signals</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl text-[#FAAD14]">7.2/10</div>
            <div className="text-xs text-[#8C8C8C]">Needs Attention</div>
          </div>
        </div>
      </div>
    </div>
  );
}
