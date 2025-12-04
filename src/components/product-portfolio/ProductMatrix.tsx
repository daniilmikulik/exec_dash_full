import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'KION Streaming',
    category: 'Media',
    stage: 'Scaling',
    impactScore: 9.2,
    sparkline: [7.5, 8.1, 8.4, 8.9, 9.0, 9.2],
    techDebt: 'low',
    nps: 45,
  },
  {
    id: 2,
    name: 'MTS Bank',
    category: 'Fintech',
    stage: 'Scaling',
    impactScore: 8.8,
    sparkline: [8.2, 8.5, 8.6, 8.7, 8.8, 8.8],
    techDebt: 'medium',
    nps: 38,
  },
  {
    id: 3,
    name: 'Cloud AI',
    category: 'AI',
    stage: 'MVP',
    impactScore: 7.5,
    sparkline: [5.5, 6.2, 6.8, 7.0, 7.3, 7.5],
    techDebt: 'low',
    nps: 52,
  },
  {
    id: 4,
    name: 'MTS ID',
    category: 'Platform',
    stage: 'Scaling',
    impactScore: 8.4,
    sparkline: [7.8, 8.0, 8.2, 8.3, 8.4, 8.4],
    techDebt: 'medium',
    nps: 41,
  },
  {
    id: 5,
    name: 'Smart Home',
    category: 'Platform',
    stage: 'Maintenance',
    impactScore: 6.8,
    sparkline: [7.2, 7.0, 6.9, 6.8, 6.8, 6.8],
    techDebt: 'high',
    nps: 28,
  },
  {
    id: 6,
    name: 'Payment Gateway',
    category: 'Fintech',
    stage: 'Scaling',
    impactScore: 9.0,
    sparkline: [8.5, 8.7, 8.8, 8.9, 9.0, 9.0],
    techDebt: 'low',
    nps: 47,
  },
];

const categories = ['All', 'Fintech', 'Media', 'AI', 'Platform'];

function MiniSparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 40;
      const y = 16 - ((value - min) / range) * 12;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg width="40" height="16" viewBox="0 0 40 16">
      <polyline
        points={points}
        fill="none"
        stroke="#52C41A"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function ProductMatrix() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((p) => p.category === activeFilter);

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Scaling':
        return { bg: '#F6FFED', text: '#52C41A', border: '#B7EB8F' };
      case 'MVP':
        return { bg: '#E6F7FF', text: '#1890FF', border: '#91D5FF' };
      case 'Maintenance':
        return { bg: '#FAFAFA', text: '#8C8C8C', border: '#D9D9D9' };
      default:
        return { bg: '#FAFAFA', text: '#595959', border: '#D9D9D9' };
    }
  };

  const getTechDebtColor = (level: string) => {
    switch (level) {
      case 'low':
        return '#52C41A';
      case 'medium':
        return '#FAAD14';
      case 'high':
        return '#E30611';
      default:
        return '#8C8C8C';
    }
  };

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[#E8E8E8]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3>Active Products (MTS Ecosystem)</h3>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-sm rounded-lg transition-all ${
                  activeFilter === cat
                    ? 'bg-[#E30611] text-white'
                    : 'bg-[#F5F5F5] text-[#595959] hover:bg-[#E8E8E8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#FAFAFA]">
            <tr>
              <th className="px-6 py-4 text-left text-sm text-[#8C8C8C]">
                Product Name
              </th>
              <th className="px-6 py-4 text-left text-sm text-[#8C8C8C]">
                Stage
              </th>
              <th className="px-6 py-4 text-left text-sm text-[#8C8C8C]">
                Impact Score
              </th>
              <th className="px-6 py-4 text-left text-sm text-[#8C8C8C]">
                Technical Debt
              </th>
              <th className="px-6 py-4 text-left text-sm text-[#8C8C8C]">
                NPS/CSI
              </th>
              <th className="px-6 py-4 text-left text-sm text-[#8C8C8C]">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => {
              const stageColors = getStageColor(product.stage);
              return (
                <tr
                  key={product.id}
                  className="border-t border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="text-[#262626]">{product.name}</div>
                    <div className="text-xs text-[#8C8C8C]">
                      {product.category}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="px-2 py-1 text-xs rounded border"
                      style={{
                        backgroundColor: stageColors.bg,
                        color: stageColors.text,
                        borderColor: stageColors.border,
                      }}
                    >
                      {product.stage}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[#262626]">
                        {product.impactScore}
                      </span>
                      <MiniSparkline data={product.sparkline} />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: getTechDebtColor(product.techDebt),
                        }}
                      />
                      <span className="text-sm text-[#595959] capitalize">
                        {product.techDebt}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-[#262626] ${
                        product.nps > 40 ? 'text-[#52C41A]' : 'text-[#FAAD14]'
                      }`}
                    >
                      +{product.nps}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-1 text-[#E30611] text-sm hover:underline">
                      View Details
                      <ExternalLink size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
