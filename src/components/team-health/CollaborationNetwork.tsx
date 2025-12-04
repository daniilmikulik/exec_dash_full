import { AlertCircle } from 'lucide-react';

export default function CollaborationNetwork() {
  // Network nodes (team members)
  const nodes = [
    { id: 'MT', name: 'Mike T.', x: 200, y: 150, avatar: 'https://images.unsplash.com/photo-1661983228690-048b2434c4fb?w=100', isBottleneck: true },
    { id: 'SK', name: 'Sarah K.', x: 320, y: 100, avatar: 'https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100', isBottleneck: false },
    { id: 'JL', name: 'John L.', x: 320, y: 200, avatar: 'https://images.unsplash.com/photo-1594077841990-3909f3a482a9?w=100', isBottleneck: false },
    { id: 'AP', name: 'Anna P.', x: 440, y: 80, avatar: 'https://images.unsplash.com/photo-1759593218431-6f1585bc14de?w=100', isBottleneck: false },
    { id: 'DW', name: 'David W.', x: 440, y: 150, avatar: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?w=100', isBottleneck: false },
    { id: 'LM', name: 'Lisa M.', x: 440, y: 220, avatar: 'https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100', isBottleneck: false },
  ];

  // Edges (connections between members)
  const edges = [
    { from: 'MT', to: 'SK', strength: 3 },
    { from: 'MT', to: 'JL', strength: 3 },
    { from: 'MT', to: 'AP', strength: 2 },
    { from: 'MT', to: 'DW', strength: 3 },
    { from: 'MT', to: 'LM', strength: 2 },
    { from: 'SK', to: 'AP', strength: 1 },
    { from: 'JL', to: 'LM', strength: 1 },
  ];

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-[#262626] mb-1">Communication Density & Bus Factor</h3>
        <p className="text-sm text-[#8C8C8C]">
          Analyzing collaboration patterns from code reviews and PRs
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Network Graph */}
        <div className="flex-1 bg-[#FAFAFA] rounded-lg p-6 flex items-center justify-center">
          <svg width="500" height="300" viewBox="0 0 600 300">
            {/* Draw edges */}
            {edges.map((edge, index) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;

              return (
                <line
                  key={index}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#D9D9D9"
                  strokeWidth={edge.strength}
                  opacity="0.6"
                />
              );
            })}

            {/* Draw nodes */}
            {nodes.map((node) => (
              <g key={node.id}>
                {/* Highlight ring for bottleneck */}
                {node.isBottleneck && (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="35"
                      fill="none"
                      stroke="#E30611"
                      strokeWidth="2"
                      strokeDasharray="4,4"
                      opacity="0.5"
                    >
                      <animate
                        attributeName="r"
                        values="35;40;35"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </>
                )}
                
                {/* Node with image */}
                <defs>
                  <clipPath id={`clip-${node.id}`}>
                    <circle cx={node.x} cy={node.y} r="25" />
                  </clipPath>
                </defs>
                <image
                  href={node.avatar}
                  x={node.x - 25}
                  y={node.y - 25}
                  width="50"
                  height="50"
                  clipPath={`url(#clip-${node.id})`}
                  preserveAspectRatio="xMidYMid slice"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="25"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                />
                
                {/* Name label below */}
                <text
                  x={node.x}
                  y={node.y + 45}
                  textAnchor="middle"
                  className="text-xs fill-[#595959]"
                >
                  {node.name}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Metrics & Alert */}
        <div className="lg:w-80 space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#F5F5F5] rounded-lg">
              <div className="text-xs text-[#8C8C8C] mb-1">Avg Connections</div>
              <div className="text-xl text-[#262626]">2.3</div>
            </div>
            <div className="p-3 bg-[#F5F5F5] rounded-lg">
              <div className="text-xs text-[#8C8C8C] mb-1">Bus Factor</div>
              <div className="text-xl text-[#E30611]">1</div>
            </div>
            <div className="p-3 bg-[#F5F5F5] rounded-lg">
              <div className="text-xs text-[#8C8C8C] mb-1">PR Reviews</div>
              <div className="text-xl text-[#262626]">47</div>
            </div>
            <div className="p-3 bg-[#F5F5F5] rounded-lg">
              <div className="text-xs text-[#8C8C8C] mb-1">This Sprint</div>
              <div className="text-xl text-[#262626]">8 days</div>
            </div>
          </div>

          {/* Alert Box */}
          <div className="p-4 bg-[#FFF1F0] border-2 border-[#E30611] rounded-lg">
            <div className="flex gap-3">
              <AlertCircle size={20} className="text-[#E30611] flex-shrink-0" />
              <div>
                <div className="text-sm text-[#262626] mb-2">
                  Bus Factor Risk Detected
                </div>
                <div className="text-xs text-[#595959] mb-3">
                  Mike T. is a bottleneck for 60% of Pull Requests. Risk of knowledge silo and single point of failure.
                </div>
                <button className="w-full px-3 py-2 bg-[#E30611] text-white text-xs rounded hover:bg-[#C00510] transition-colors">
                  Redistribute Work
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}