// POC landing page after login: the two pillars of the demo, courses and AI Mentor.
// All the data here is MOCK (features/*/mocks.ts) to show the vision to DataPulse.
import { featuredScenarios } from "@/features/ai-mentor/mocks";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { learningStats, myProviders } from "@/features/courses/mocks";
import AiMentorCard from "@/features/home/components/AiMentorCard";
import HeroBanner from "@/features/home/components/HeroBanner";
import MyCoursesCard from "@/features/home/components/MyCoursesCard";
import StatsBar from "@/features/home/components/StatsBar";

export default function HomePage() {
  const { user } = useAuth();
  const firstName = user?.first_name ?? "";

  return (
    <div className="space-y-4">
      <HeroBanner firstName={firstName} />
      <div className="grid items-start gap-4 xl:grid-cols-[1.27fr_1fr]">
        <MyCoursesCard providers={myProviders} />
        <AiMentorCard firstName={firstName} scenarios={featuredScenarios} />
      </div>
      <StatsBar {...learningStats} />
    </div>
  );
}
