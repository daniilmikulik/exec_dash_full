import { useState } from 'react';
import SettingsSidebar from './settings/SettingsSidebar';
import EthicsPrivacy from './settings/EthicsPrivacy';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('ethics-privacy');

  return (
    <div className="flex gap-6 mt-6">
      <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1">
        {activeTab === 'ethics-privacy' && <EthicsPrivacy />}
        {activeTab === 'integrations' && (
          <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
            <h2 className="text-[#262626] mb-2">Integrations</h2>
            <p className="text-[#8C8C8C]">Coming soon...</p>
          </div>
        )}
        {activeTab === 'access-control' && (
          <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
            <h2 className="text-[#262626] mb-2">Access Control</h2>
            <p className="text-[#8C8C8C]">Coming soon...</p>
          </div>
        )}
        {activeTab === 'scoring-models' && (
          <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
            <h2 className="text-[#262626] mb-2">Scoring Models</h2>
            <p className="text-[#8C8C8C]">Coming soon...</p>
          </div>
        )}
        {activeTab === 'billing' && (
          <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
            <h2 className="text-[#262626] mb-2">Billing</h2>
            <p className="text-[#8C8C8C]">Coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}
