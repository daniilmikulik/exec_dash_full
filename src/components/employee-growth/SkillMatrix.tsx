export default function SkillMatrix() {
  const skills = [
    { name: 'Backend', current: 85, target: 90 },
    { name: 'DevOps', current: 75, target: 80 },
    { name: 'Architecture', current: 60, target: 80 },
    { name: 'Soft Skills', current: 80, target: 85 },
    { name: 'Product Sense', current: 70, target: 75 },
  ];

  // Calculate points for radar chart
  const calculatePoint = (value: number, index: number, total: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const radius = (value / 100) * 120;
    const x = 150 + radius * Math.cos(angle);
    const y = 150 + radius * Math.sin(angle);
    return { x, y };
  };

  const currentPoints = skills.map((skill, i) =>
    calculatePoint(skill.current, i, skills.length)
  );
  const targetPoints = skills.map((skill, i) =>
    calculatePoint(skill.target, i, skills.length)
  );

  const currentPath = currentPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ') + ' Z';
  const targetPath = targetPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ') + ' Z';

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[#E8E8E8]">
        <h3>Skill Matrix (PaintDrip Profile)</h3>
      </div>
      <div className="p-6">
        <div className="flex justify-center mb-6">
          <svg width="300" height="300" viewBox="0 0 300 300">
            {/* Grid circles */}
            {[25, 50, 75, 100].map((percent) => (
              <circle
                key={percent}
                cx="150"
                cy="150"
                r={(percent / 100) * 120}
                fill="none"
                stroke="#E8E8E8"
                strokeWidth="1"
              />
            ))}

            {/* Grid lines */}
            {skills.map((_, i) => {
              const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
              const x = 150 + 120 * Math.cos(angle);
              const y = 150 + 120 * Math.sin(angle);
              return (
                <line
                  key={i}
                  x1="150"
                  y1="150"
                  x2={x}
                  y2={y}
                  stroke="#E8E8E8"
                  strokeWidth="1"
                />
              );
            })}

            {/* Target level (dotted) */}
            <path
              d={targetPath}
              fill="#FFD8BF"
              fillOpacity="0.3"
              stroke="#FAAD14"
              strokeWidth="2"
              strokeDasharray="5,5"
            />

            {/* Current level (solid) */}
            <path
              d={currentPath}
              fill="#FFE6E6"
              fillOpacity="0.5"
              stroke="#E30611"
              strokeWidth="2"
            />

            {/* Labels */}
            {skills.map((skill, i) => {
              const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
              const x = 150 + 145 * Math.cos(angle);
              const y = 150 + 145 * Math.sin(angle);
              return (
                <text
                  key={skill.name}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs fill-[#595959]"
                >
                  {skill.name}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#E30611]"></div>
            <span className="text-sm text-[#595959]">Current Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#FAAD14] border-dashed border-t-2 border-[#FAAD14]"></div>
            <span className="text-sm text-[#595959]">Target Level</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F6FFED] border border-[#B7EB8F] rounded-lg">
          <p className="text-sm text-[#52C41A] text-center">
            ✨ Strong progress in DevOps skills this quarter
          </p>
        </div>
      </div>
    </div>
  );
}
