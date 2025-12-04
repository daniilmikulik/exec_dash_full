import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AIActionCenter from './components/AIActionCenter';
import KPICards from './components/KPICards';
import ProductTeamGrid from './components/ProductTeamGrid';
import EmployeeGrowth from './components/EmployeeGrowth';
import ProductPortfolio from './components/ProductPortfolio';
import TeamHealth from './components/TeamHealth';
import Settings from './components/Settings';
import { useState } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('overview');

  return (
    <div className="flex min-h-screen bg-[#F5F5F5]">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col">
        <Header onNavigate={setCurrentPage} />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-[1600px] mx-auto">
            {currentPage === 'overview' && (
              <>
                <AIActionCenter />
                <KPICards />
                <ProductTeamGrid />
              </>
            )}
            {currentPage === 'employee-growth' && <EmployeeGrowth />}
            {currentPage === 'portfolio' && <ProductPortfolio />}
            {currentPage === 'team-health' && <TeamHealth />}
            {currentPage === 'settings' && <Settings />}
          </div>
        </main>
      </div>
    </div>
  );
}