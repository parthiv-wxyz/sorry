import YesExperience from '@/components/yes/YesExperience';

export default function YesPage({ searchParams }: { searchParams: { intro?: string } }) {
  return <YesExperience skipIntro={searchParams.intro === 'complete'} />;
}
