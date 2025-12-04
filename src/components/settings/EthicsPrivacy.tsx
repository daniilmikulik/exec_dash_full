import { useState } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function EthicsPrivacy() {
  const [anonymizeFeedback, setAnonymizeFeedback] = useState(true);
  const [burnoutShield, setBurnoutShield] = useState(true);
  const [retentionPeriod, setRetentionPeriod] = useState('5-years');
  const [biasSensitivity, setBiasSensitivity] = useState(75);
  const [productImpact, setProductImpact] = useState(40);
  const [teamHealth, setTeamHealth] = useState(30);
  const [employeeGrowth, setEmployeeGrowth] = useState(30);

  const total = productImpact + teamHealth + employeeGrowth;

  const integrations = [
    { name: 'Jira', status: 'syncing', lastSync: '2 min ago', logo: '🎯' },
    { name: 'GitLab', status: 'syncing', lastSync: '5 min ago', logo: '🦊' },
    { name: 'Workday', status: 'syncing', lastSync: '1 hour ago', logo: '👥' },
    { name: 'Slack', status: 'warning', lastSync: 'Re-auth required', logo: '💬' },
  ];

  return (
    <div className="space-y-6">
      {/* Privacy & Anonymization Standards */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
        <div className="mb-6">
          <h2 className="text-[#262626] mb-2">Data Governance & Ethics</h2>
          <p className="text-sm text-[#8C8C8C]">
            Configure how sensitive employee data is handled to comply with local laws and company culture.
          </p>
        </div>

        <div className="space-y-6">
          {/* Toggle 1 */}
          <div className="flex items-start justify-between pb-6 border-b border-[#F0F0F0]">
            <div className="flex-1">
              <div className="text-[#262626] mb-1">Anonymize Individual Feedback</div>
              <div className="text-sm text-[#8C8C8C]">
                Names in 360-reviews will be hidden from managers.
              </div>
            </div>
            <button
              onClick={() => setAnonymizeFeedback(!anonymizeFeedback)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                anonymizeFeedback ? 'bg-[#52C41A]' : 'bg-[#D9D9D9]'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  anonymizeFeedback ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Toggle 2 */}
          <div className="flex items-start justify-between pb-6 border-b border-[#F0F0F0]">
            <div className="flex-1">
              <div className="text-[#262626] mb-1">Burnout Shield (Private Mode)</div>
              <div className="text-sm text-[#8C8C8C]">
                Well-being alerts are visible ONLY to the employee, not to HR.
              </div>
            </div>
            <button
              onClick={() => setBurnoutShield(!burnoutShield)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                burnoutShield ? 'bg-[#52C41A]' : 'bg-[#D9D9D9]'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  burnoutShield ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Dropdown */}
          <div>
            <label className="block text-[#262626] mb-2">Data Retention Period</label>
            <select
              value={retentionPeriod}
              onChange={(e) => setRetentionPeriod(e.target.value)}
              className="w-full px-4 py-3 border border-[#D9D9D9] rounded-lg bg-white text-[#262626] focus:border-[#E30611] focus:outline-none transition-colors"
            >
              <option value="1-year">1 Year</option>
              <option value="3-years">3 Years</option>
              <option value="5-years">5 Years (Regulatory compliant)</option>
              <option value="7-years">7 Years</option>
              <option value="indefinite">Indefinite</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bias Detection Calibration */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
        <div className="mb-6">
          <h2 className="text-[#262626] mb-2">AI Fairness Configuration</h2>
          <p className="text-sm text-[#8C8C8C]">
            Adjust how aggressively the AI flags potentially biased language in performance reviews.
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-[#262626] mb-3">Bias Sensitivity Threshold</label>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[#8C8C8C]">Low</span>
            <input
              type="range"
              min="0"
              max="100"
              value={biasSensitivity}
              onChange={(e) => setBiasSensitivity(Number(e.target.value))}
              className="flex-1 h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer accent-[#E30611]"
            />
            <span className="text-sm text-[#8C8C8C]">High</span>
            <div className="w-16 text-center px-3 py-1 bg-[#F5F5F5] rounded text-[#262626]">
              {biasSensitivity}%
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#F6FFED] border border-[#B7EB8F] rounded-lg flex items-center gap-3">
          <CheckCircle size={20} className="text-[#52C41A] flex-shrink-0" />
          <div className="text-sm text-[#52C41A]">
            Model last validated: <span className="font-medium">Today at 09:00 AM</span>
          </div>
        </div>
      </div>

      {/* Scoring Weights */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
        <div className="mb-6">
          <h2 className="text-[#262626] mb-2">Global Score Calculation</h2>
          <p className="text-sm text-[#8C8C8C]">
            Adjust the weight of each major metric group for the Total Score.
          </p>
        </div>

        <div className="space-y-6 mb-6">
          {/* Product Impact Slider */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-[#262626]">Product Impact</label>
              <div className="px-3 py-1 bg-[#FFF1F0] text-[#E30611] rounded">
                {productImpact}%
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={productImpact}
              onChange={(e) => {
                const newValue = Number(e.target.value);
                const diff = newValue - productImpact;
                if (teamHealth - diff >= 0) {
                  setProductImpact(newValue);
                  setTeamHealth(teamHealth - diff);
                }
              }}
              className="w-full h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer accent-[#E30611]"
            />
          </div>

          {/* Team Health Slider */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-[#262626]">Team Health</label>
              <div className="px-3 py-1 bg-[#E6F7FF] text-[#1890FF] rounded">
                {teamHealth}%
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={teamHealth}
              onChange={(e) => {
                const newValue = Number(e.target.value);
                const diff = newValue - teamHealth;
                if (employeeGrowth - diff >= 0) {
                  setTeamHealth(newValue);
                  setEmployeeGrowth(employeeGrowth - diff);
                }
              }}
              className="w-full h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer accent-[#1890FF]"
            />
          </div>

          {/* Employee Growth Slider */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-[#262626]">Employee Growth</label>
              <div className="px-3 py-1 bg-[#F6FFED] text-[#52C41A] rounded">
                {employeeGrowth}%
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={employeeGrowth}
              onChange={(e) => {
                const newValue = Number(e.target.value);
                const diff = newValue - employeeGrowth;
                if (productImpact - diff >= 0) {
                  setEmployeeGrowth(newValue);
                  setProductImpact(productImpact - diff);
                }
              }}
              className="w-full h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer accent-[#52C41A]"
            />
          </div>
        </div>

        {/* Total Counter */}
        <div className={`p-4 border-2 rounded-lg flex items-center justify-between ${
          total === 100
            ? 'bg-[#F6FFED] border-[#52C41A]'
            : 'bg-[#FFF1F0] border-[#E30611]'
        }`}>
          <div className="flex items-center gap-2">
            {total === 100 ? (
              <CheckCircle size={20} className="text-[#52C41A]" />
            ) : (
              <AlertCircle size={20} className="text-[#E30611]" />
            )}
            <span className={`text-sm ${total === 100 ? 'text-[#52C41A]' : 'text-[#E30611]'}`}>
              {total === 100 ? 'Total weight is balanced' : 'Total must equal 100%'}
            </span>
          </div>
          <div className={`text-2xl ${total === 100 ? 'text-[#52C41A]' : 'text-[#E30611]'}`}>
            {total}%
          </div>
        </div>
      </div>

      {/* Integrations Status */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl p-8">
        <div className="mb-6">
          <h2 className="text-[#262626] mb-2">Connected Data Sources</h2>
          <p className="text-sm text-[#8C8C8C]">
            External systems providing data to PerfLect analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className="p-5 border border-[#E8E8E8] rounded-lg hover:border-[#E30611] transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{integration.logo}</div>
                <div
                  className={`w-3 h-3 rounded-full ${
                    integration.status === 'syncing'
                      ? 'bg-[#52C41A]'
                      : 'bg-[#FAAD14]'
                  }`}
                />
              </div>
              <div className="text-[#262626] mb-1">{integration.name}</div>
              <div className="text-xs text-[#8C8C8C]">
                {integration.status === 'syncing' ? 'Last sync: ' : ''}
                {integration.lastSync}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
