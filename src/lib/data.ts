import rawData from '@/data/cvData.json';
import type { PortfolioData } from '@/types/cv';

export function getPortfolioData(): PortfolioData {
  return rawData as PortfolioData;
}
