import { Rocket, Clock, AlertTriangle, Wrench } from 'lucide-react';

const metrics = [
  {
    title: 'Deployment Frequency',
    value: 'Daily',
    badge: 'Elite',
    badgeColor: '#52C41A',
    badgeBg: '#F6FFED',
    icon: Rocket,
    iconBg: '#F6FFED',
    iconColor: '#52C41A',
  },
  {
    title: 'Lead Time',
    value: '4 Hours',
    badge: 'Elite',
    badgeColor: '#52C41A',
    badgeBg: '#F6FFED',
    icon: Clock,
    iconBg: '#F6FFED',
    iconColor: '#52C41A',
  },
  {
    title: 'Change Failure Rate',
    value: '18%',
    badge: 'Warning',
    badgeColor: '#FAAD14',
    badgeBg: '#FFF7E6',
    icon: AlertTriangle,
    iconBg: '#FFF7E6',
    iconColor: '#FAAD14',
  },
  {
    title: 'MTTR (Recovery)',
    value: '45 Mins',
    badge: 'High',
    badgeColor: '#52C41A',
    badgeBg: '#F6FFED',
    icon: Wrench,
    iconBg: '#F6FFED',
    iconColor: '#52C41A',
  },
];

export default function DORAMetrics() {
  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-[#262626] mb-1">Process Efficiency</h3>
        <p className="text-sm text-[#8C8C8C]">DORA Metrics</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="p-4 border border-[#E8E8E8] rounded-lg hover:border-[#E30611] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: metric.iconBg }}
                >
                  <Icon size={20} style={{ color: metric.iconColor }} />
                </div>
                <span
                  className="px-2 py-1 text-xs rounded"
                  style={{
                    color: metric.badgeColor,
                    backgroundColor: metric.badgeBg,
                  }}
                >
                  {metric.badge}
                </span>
              </div>
              <div className="text-xs text-[#8C8C8C] mb-1">{metric.title}</div>
              <div className="text-2xl text-[#262626]">{metric.value}</div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-[#FAFAFA] rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#595959]">Overall DORA Rating</span>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((star) => (
                <div
                  key={star}
                  className="w-2 h-2 rounded-full bg-[#52C41A]"
                />
              ))}
              <div className="w-2 h-2 rounded-full bg-[#E8E8E8]" />
            </div>
            <span className="text-[#262626]">High Performer</span>
          </div>
        </div>
      </div>
    </div>
  );
}
