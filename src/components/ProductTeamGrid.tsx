import { ExternalLink } from "lucide-react";

const productData = [
  {
    id: 1,
    product: "Payment Gateway",
    impact: 92,
    status: "on-track",
  },
  {
    id: 2,
    product: "Analytics Platform",
    impact: 85,
    status: "on-track",
  },
  {
    id: 3,
    product: "Mobile SDK",
    impact: 68,
    status: "at-risk",
  },
  {
    id: 4,
    product: "API Management",
    impact: 78,
    status: "on-track",
  },
];

const teamData = [
  {
    key: "1",
    team: "Payment Team",
    members: [
      {
        initials: "JD",
        avatar:
          "https://images.unsplash.com/photo-1594077841990-3909f3a482a9?w=100",
      },
      {
        initials: "SK",
        avatar:
          "https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100",
      },
      {
        initials: "AM",
        avatar:
          "https://images.unsplash.com/photo-1759593218431-6f1585bc14de?w=100",
      },
      {
        initials: "RT",
        avatar:
          "https://images.unsplash.com/photo-1661983228690-048b2434c4fb?w=100",
      },
    ],
    metric: "Cycle Time",
    value: "8.2 days",
    benchmark: "5.0 days",
    status: "attention",
  },
  {
    key: "2",
    team: "Mobile Team",
    members: [
      {
        initials: "LP",
        avatar:
          "https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100",
      },
      {
        initials: "MK",
        avatar:
          "https://images.unsplash.com/photo-1661983228690-048b2434c4fb?w=100",
      },
      {
        initials: "DW",
        avatar:
          "https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?w=100",
      },
    ],
    metric: "Cycle Time",
    value: "4.8 days",
    benchmark: "5.0 days",
    status: "good",
  },
  {
    key: "3",
    team: "Backend Team",
    members: [
      {
        initials: "RG",
        avatar:
          "https://images.unsplash.com/photo-1594077841990-3909f3a482a9?w=100",
      },
      {
        initials: "HS",
        avatar:
          "https://images.unsplash.com/photo-1759593218431-6f1585bc14de?w=100",
      },
      {
        initials: "NK",
        avatar:
          "https://images.unsplash.com/photo-1661983228690-048b2434c4fb?w=100",
      },
      {
        initials: "PL",
        avatar:
          "https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?w=100",
      },
      {
        initials: "QT",
        avatar:
          "https://images.unsplash.com/photo-1743865319071-929ac8a27bcd?w=100",
      },
    ],
    metric: "Cycle Time",
    value: "6.1 days",
    benchmark: "5.0 days",
    status: "attention",
  },
];

export default function ProductTeamGrid() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* Products Card */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E8E8]">
          <h3>Top Products</h3>
        </div>
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E8E8E8]">
                <th className="text-left pb-3 text-sm text-[#8C8C8C]">
                  Product Name
                </th>
                <th className="text-left pb-3 text-sm text-[#8C8C8C]">
                  Impact Score
                </th>
                <th className="text-left pb-3 text-sm text-[#8C8C8C]">
                  Quarterly Goal
                </th>
              </tr>
            </thead>
            <tbody>
              {productData.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-[#F0F0F0] last:border-b-0"
                >
                  <td className="py-4 text-[#262626]">{product.product}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 max-w-[120px] h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${product.impact}%`,
                            backgroundColor:
                              product.impact >= 80 ? "#52C41A" : "#FAAD14",
                          }}
                        />
                      </div>
                      <span className="text-sm text-[#595959]">
                        {product.impact}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    {product.status === "on-track" ? (
                      <span className="px-2 py-1 bg-[#F6FFED] text-[#52C41A] text-xs rounded border border-[#B7EB8F]">
                        On Track
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-[#FFF1F0] text-[#E30611] text-xs rounded border border-[#FFCCC7]">
                        At Risk
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Teams Card */}
      <div className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E8E8]">
          <h3>Teams Requiring Attention</h3>
        </div>
        <div className="p-6 flex flex-col gap-4">
          {teamData.map((team) => (
            <div
              key={team.key}
              className="p-4 bg-[#FAFAFA] border border-[#E8E8E8] rounded-lg"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-[#262626] mb-2">{team.team}</div>
                  <div className="flex -space-x-2">
                    {team.members.map((member, idx) => (
                      <img
                        key={idx}
                        src={member.avatar}
                        alt={member.initials}
                        className="w-6 h-6 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                </div>
                <a
                  href="#"
                  className="flex items-center gap-1 text-[#E30611] text-xs hover:underline"
                >
                  Deep Dive
                  <ExternalLink size={12} />
                </a>
              </div>
              <div className="flex justify-between text-xs text-[#8C8C8C]">
                <span>{team.metric}</span>
                <span>
                  {team.value}{" "}
                  <span
                    className={
                      team.status === "good"
                        ? "text-[#52C41A]"
                        : "text-[#FAAD14]"
                    }
                  >
                    vs {team.benchmark} benchmark
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
