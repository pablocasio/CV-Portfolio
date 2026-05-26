import { MissionControl } from '@/components/mission/MissionControl';
import { getPortfolioData } from '@/lib/data';

export default function Home() {
  const data = getPortfolioData();
  return <MissionControl data={data} />;
}
