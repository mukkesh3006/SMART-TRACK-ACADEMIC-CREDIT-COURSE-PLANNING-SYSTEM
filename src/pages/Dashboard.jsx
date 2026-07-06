import { GraduationCap, BookOpenCheck, Layers, Award, TrendingUp, RefreshCw } from "lucide-react";
import { DashboardProvider } from "@/context/DashboardContext";
import { useDashboard } from "@/hooks/useDashboard";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/common/EmptyState";

import { CreditCard } from "@/components/dashboard/CreditCard";
import { CreditCardSkeleton } from "@/components/dashboard/CreditCardSkeleton";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { CreditProgressCard } from "@/components/dashboard/CreditProgressCard";
import { SemesterProgress } from "@/components/dashboard/SemesterProgress";
import { CreditProgressPie } from "@/components/dashboard/CreditProgressPie";
import { CreditsPerSemesterBar } from "@/components/dashboard/CreditsPerSemesterBar";
import { GPAChart } from "@/components/dashboard/GPAChart";
import { BasketDistributionArea } from "@/components/dashboard/BasketDistributionArea";
import { ChartSkeleton } from "@/components/dashboard/ChartSkeleton";
import { RecentCourses } from "@/components/dashboard/RecentCourses";
import { PendingCredits } from "@/components/dashboard/PendingCredits";
import { UpcomingPlannedCourses } from "@/components/dashboard/UpcomingPlannedCourses";
import { ListCardSkeleton } from "@/components/dashboard/ListCardSkeleton";

import { formatCGPA, formatCredits } from "@/utils/calculations";

function DashboardContent() {
  const { data, isLoading, error, refresh } = useDashboard();

  if (error) {
    return (
      <EmptyState
        icon={RefreshCw}
        title="Couldn't load your dashboard"
        description={error}
        action={
          <Button variant="outline" onClick={refresh}>
            Try again
          </Button>
        }
      />
    );
  }

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <CreditCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <ListCardSkeleton />
          <ListCardSkeleton />
          <ListCardSkeleton />
        </div>
      </div>
    );
  }

  const {
    credits,
    cgpa,
    graduationProgress,
    charts,
    recentCourses,
    pendingMandatoryCourses,
    upcomingPlannedCourses,
    student,
  } = data;

  const averageCreditsPerSemester =
    charts.creditsPerSemester.length > 0
      ? Math.round(
          charts.creditsPerSemester.reduce((sum, s) => sum + s.credits, 0) /
            charts.creditsPerSemester.length
        )
      : 0;

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <CreditCard
          label="Completed Credits"
          value={formatCredits(credits.completed)}
          icon={BookOpenCheck}
          accent="verified"
          helperText={`of ${formatCredits(credits.required)} required`}
        />
        <CreditCard
          label="Remaining Credits"
          value={formatCredits(credits.remaining)}
          icon={Layers}
          accent="flag"
          helperText="to graduate"
        />
        <CreditCard
          label="Current Semester Credits"
          value={formatCredits(credits.current)}
          icon={TrendingUp}
          accent="gold"
          helperText={student?.currentSemester ? `Sem ${student.currentSemester}` : undefined}
        />
        <CreditCard
          label="CGPA"
          value={formatCGPA(cgpa)}
          icon={Award}
          accent="ink"
          helperText="cumulative"
        />
        <CreditCard
          label="Graduation Progress"
          value={graduationProgress}
          suffix="%"
          icon={GraduationCap}
          accent="gold"
          helperText="requirement completed"
        />
      </div>

      {/* Quick stats */}
      <QuickStats
        student={student}
        pendingMandatoryCount={pendingMandatoryCourses.length}
        upcomingPlannedCount={upcomingPlannedCourses.length}
        averageCreditsPerSemester={averageCreditsPerSemester}
      />

      {/* Credit progress + semester load */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CreditProgressCard
          completed={credits.completed}
          required={credits.required}
          remaining={credits.remaining}
          progressPercent={graduationProgress}
        />
        <SemesterProgress
          currentCredits={credits.current}
          semesterLabel={
            student?.currentSemester ? `Sem ${student.currentSemester}` : "Current semester"
          }
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CreditProgressPie data={charts.creditProgressPie} />
        <CreditsPerSemesterBar data={charts.creditsPerSemester} />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GPAChart data={charts.cgpaTrend} />
        <BasketDistributionArea data={charts.basketDistribution} />
      </div>

      {/* Lists */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RecentCourses courses={recentCourses} />
        <PendingCredits courses={pendingMandatoryCourses} />
        <UpcomingPlannedCourses courses={upcomingPlannedCourses} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
