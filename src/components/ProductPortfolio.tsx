import { useState } from 'react';
import ProductHeader from './product-portfolio/ProductHeader';
import ProductTabs from './product-portfolio/ProductTabs';
import BusinessVitality from './product-portfolio/BusinessVitality';
import StrategyGoals from './product-portfolio/StrategyGoals';
import TechnicalDebt from './product-portfolio/TechnicalDebt';
import AIExecutiveSummary from './product-portfolio/AIExecutiveSummary';

export default function ProductPortfolio() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="text-sm text-[#8C8C8C]">
        <span className="hover:text-[#E30611] cursor-pointer">Portfolio</span>
        <span className="mx-2">/</span>
        <span className="hover:text-[#E30611] cursor-pointer">Media Vertical</span>
        <span className="mx-2">/</span>
        <span className="text-[#262626]">MTS KION</span>
      </div>

      <ProductHeader />
      <ProductTabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      {activeTab === 'overview' && (
        <>
          <BusinessVitality />
          <StrategyGoals />
          <TechnicalDebt />
          <AIExecutiveSummary />
        </>
      )}
      
      {activeTab === 'financials' && (
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
          <h2 className="text-[#262626] mb-2">Financials</h2>
          <p className="text-[#8C8C8C]">Detailed financial metrics coming soon...</p>
        </div>
      )}
      
      {activeTab === 'team' && (
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
          <h2 className="text-[#262626] mb-2">Team</h2>
          <p className="text-[#8C8C8C]">Team composition and metrics coming soon...</p>
        </div>
      )}
      
      {activeTab === 'settings' && (
        <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
          <h2 className="text-[#262626] mb-2">Product Settings</h2>
          <p className="text-[#8C8C8C]">Product configuration coming soon...</p>
        </div>
      )}
    </div>
  );
}
