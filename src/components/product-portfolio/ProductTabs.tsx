import { BarChart3, DollarSign, Users, Settings } from 'lucide-react';

const tabs = [
  { key: 'overview', label: 'Overview', icon: BarChart3 },
  { key: 'financials', label: 'Financials', icon: DollarSign },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'settings', label: 'Settings', icon: Settings },
];

interface ProductTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function ProductTabs({ activeTab, onTabChange }: ProductTabsProps) {
  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
      <div className="flex border-b border-[#E8E8E8]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`flex items-center gap-2 px-6 py-4 transition-all ${
                isActive
                  ? 'text-[#E30611] border-b-2 border-[#E30611] bg-[#FFF1F0]'
                  : 'text-[#595959] hover:bg-[#FAFAFA]'
              }`}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
