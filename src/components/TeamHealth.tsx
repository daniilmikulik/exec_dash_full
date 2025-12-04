import TeamHeader from './team-health/TeamHeader';
import PsychologicalSafetyPulse from './team-health/PsychologicalSafetyPulse';
import DORAMetrics from './team-health/DORAMetrics';
import CollaborationNetwork from './team-health/CollaborationNetwork';
import AITeamDoctor from './team-health/AITeamDoctor';

export default function TeamHealth() {
  return (
    <div className="space-y-6">
      <TeamHeader />
      
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <PsychologicalSafetyPulse />
        <DORAMetrics />
      </div>
      
      <CollaborationNetwork />
      <AITeamDoctor />
    </div>
  );
}
