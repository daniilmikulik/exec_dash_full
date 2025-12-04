import EmployeeHeroCard from './employee-growth/EmployeeHeroCard';
import SkillMatrix from './employee-growth/SkillMatrix';
import AIGrowthAdvisor from './employee-growth/AIGrowthAdvisor';
import ContributionImpact from './employee-growth/ContributionImpact';

export default function EmployeeGrowth() {
  return (
    <div className="space-y-6">
      <EmployeeHeroCard />
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SkillMatrix />
        <AIGrowthAdvisor />
      </div>
      
      <ContributionImpact />
    </div>
  );
}
