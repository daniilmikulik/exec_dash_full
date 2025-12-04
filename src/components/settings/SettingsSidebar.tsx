import { Plug, Shield, Sliders, Lock, CreditCard } from 'lucide-react';

const menuItems = [
  {
    key: 'integrations',
    icon: Plug,
    label: 'Integrations',
  },
  {
    key: 'access-control',
    icon: Shield,
    label: 'Access Control',
  },
  {
    key: 'scoring-models',
    icon: Sliders,
    label: 'Scoring Models',
  },
  {
    key: 'ethics-privacy',
    icon: Lock,
    label: 'Ethics & Privacy',
  },
  {
    key: 'billing',
    icon: CreditCard,
    label: 'Billing',
  },
];

interface SettingsSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function SettingsSidebar({ activeTab, onTabChange }: SettingsSidebarProps) {
  return (
    <aside className="w-64 bg-white border border-[#E8E8E8] rounded-xl p-4 h-fit sticky top-6">
      <h3 className="text-[#262626] mb-4 px-2">Settings</h3>
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onTabChange(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#FFF1F0] text-[#E30611]'
                  : 'text-[#595959] hover:bg-[#F5F5F5]'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
