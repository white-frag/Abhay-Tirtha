import HeroSection from '../components/home/HeroSection';
import ProgressBar from '../components/home/ProgressBar';
import ContributionTiles from '../components/home/ContributionTiles';
import ProjectOverview from '../components/home/ProjectOverview';
import VideoSection from '../components/home/VideoSection';
import StyledLineChart from '../components/charts/StyledLineChart';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const handleDonate = () => {
    onNavigate('donate');
  };

  const handleProgramClick = (programSlug: string) => {
    onNavigate('seva-programs');
  };

  return (
    <div>
      <HeroSection onDonate={handleDonate} />
      <ProgressBar />
      <ContributionTiles onProgramClick={handleProgramClick} />
      <ProjectOverview />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-16">
        <StyledLineChart />
      </div>
      <VideoSection />
    </div>
  );
}
