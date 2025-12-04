import { BarChart2, Package, Users, TrendingUp, Settings } from "lucide-react";
import MTSLogo from "../assets/MTC_Logo_RGB.svg";

const menuItems = [
  {
    key: "overview",
    icon: BarChart2,
    label: "Overview",
  },
  {
    key: "portfolio",
    icon: Package,
    label: "Product Portfolio",
  },
  {
    key: "team-health",
    icon: Users,
    label: "Team Health",
  },
  {
    key: "employee-growth",
    icon: TrendingUp,
    label: "Employee Growth",
  },
  {
    key: "settings",
    icon: Settings,
    label: "Settings",
  },
];

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  return (
    <aside className="w-[260px] bg-white border-r border-[#E8E8E8] h-screen sticky top-0 left-0 flex flex-col">
      <div className="h-[72px] px-6 border-b border-[#E8E8E8] flex items-center">
        <div className="flex items-center gap-2">
          <img src={MTSLogo} alt="MTS Logo" className="h-8 w-auto" />
          <span className="text-[#262626] text-xl font-medium">PerfLect</span>
        </div>
      </div>

      <nav className="flex-1 p-3 pt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onPageChange(item.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all ${
                isActive
                  ? "bg-[#FFF1F0] text-[#E30611]"
                  : "text-[#595959] hover:bg-[#F5F5F5]"
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-[#E8E8E8]">
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3NjQ3NzM0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="John Doe"
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="text-[#262626] mb-0.5">John Doe</div>
            <div className="text-xs text-[#8C8C8C]">Executive</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
