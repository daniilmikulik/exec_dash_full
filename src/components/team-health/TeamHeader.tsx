export default function TeamHeader() {
  const members = [
    { initials: 'MT', name: 'Mike T.', avatar: 'https://images.unsplash.com/photo-1661983228690-048b2434c4fb?w=100' },
    { initials: 'SK', name: 'Sarah K.', avatar: 'https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100' },
    { initials: 'JL', name: 'John L.', avatar: 'https://images.unsplash.com/photo-1594077841990-3909f3a482a9?w=100' },
    { initials: 'AP', name: 'Anna P.', avatar: 'https://images.unsplash.com/photo-1759593218431-6f1585bc14de?w=100' },
    { initials: 'DW', name: 'David W.', avatar: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?w=100' },
    { initials: 'LM', name: 'Lisa M.', avatar: 'https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100' },
  ];

  return (
    <div className="bg-white border border-[#E8E8E8] rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-[#262626] mb-2">Checkout Core Team</h2>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {members.map((member, index) => (
                  <img
                    key={index}
                    src={member.avatar}
                    alt={member.name}
                    title={member.name}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <span className="text-sm text-[#8C8C8C]">6 members</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 bg-[#F6FFED] text-[#52C41A] rounded-lg border border-[#B7EB8F] flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#52C41A] animate-pulse"></div>
            Sprint Active
          </span>
          <div className="text-right">
            <div className="text-xs text-[#8C8C8C]">Sprint 23</div>
            <div className="text-sm text-[#262626]">Day 8 of 14</div>
          </div>
        </div>
      </div>
    </div>
  );
}