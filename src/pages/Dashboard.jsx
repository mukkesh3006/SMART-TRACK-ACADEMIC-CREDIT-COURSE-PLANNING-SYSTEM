import { GraduationCap, BookOpenCheck, Layers, Award, TrendingUp, RefreshCw } from "lucide-react";
import { DashboardProvider } from "@/context/DashboardContext";
import { useDashboard } from "@/hooks/useDashboard";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/common/EmptyState";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { CreditCard } from "@/components/dashboard/CreditCard";
import { CreditCardSkeleton } from "@/components/dashboard/CreditCardSkeleton";
import { AcademicHealthCard } from "@/components/dashboard/AcademicHealthCard";
import { CreditProgressCard } from "@/components/dashboard/CreditProgressCard";
import { SemesterProgress } from "@/components/dashboard/SemesterProgress";
import { CreditProgressPie } from "@/components/dashboard/CreditProgressPie";
import { CreditsPerSemesterBar } from "@/components/dashboard/CreditsPerSemesterBar";
import { GPAChart } from "@/components/dashboard/GPAChart";
import { BasketDistributionArea } from "@/components/dashboard/BasketDistributionArea";
import { ChartSkeleton } from "@/components/dashboard/ChartSkeleton";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { PendingCredits } from "@/components/dashboard/PendingCredits";
import { ListCardSkeleton } from "@/components/dashboard/ListCardSkeleton";

import { formatCGPA, formatCredits } from "@/utils/calculations";

// Staggered entrance delay for each section — subtle, CSS-only, respects
// prefers-reduced-motion (handled in globals.css).
const fadeStyle = (index) => ({ animationDelay: `${index * 60}ms` });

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
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <CreditCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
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
    pendingMandatoryCourses,
    academicHealth,
    recentActivity,
    student,
  } = data;

  // CGPA trend for the "Current Semester Credits" card trend indicator.
  const cgpaDelta =
    charts.cgpaTrend.length >= 2
      ? charts.cgpaTrend[charts.cgpaTrend.length - 1].cgpa -
        charts.cgpaTrend[charts.cgpaTrend.length - 2].cgpa
      : 0;

  return (
    <div className="space-y-8">
      <div className="animate-fade-up flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" style={fadeStyle(0)}>
        <DashboardHeader name={student?.name} />
      </div>

      <div className="animate-fade-up" style={fadeStyle(1)}>
        <QuickActions />
      </div>

      {/* Summary cards */}
      <div className="animate-fade-up grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5" style={fadeStyle(2)}>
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
          trend={
            cgpaDelta !== 0
              ? {
                  direction: cgpaDelta > 0 ? "up" : "down",
                  label: `${cgpaDelta > 0 ? "+" : ""}${cgpaDelta.toFixed(2)} vs last sem`,
                }
              : undefined
          }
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

      {/* Health, credit progress, semester load */}
      <div className="animate-fade-up grid grid-cols-1 gap-4 lg:grid-cols-3" style={fadeStyle(3)}>
        <AcademicHealthCard health={academicHealth} />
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
      <div className="animate-fade-up grid grid-cols-1 gap-4 lg:grid-cols-2" style={fadeStyle(4)}>
        <CreditProgressPie data={charts.creditProgressPie} />
        <CreditsPerSemesterBar data={charts.creditsPerSemester} />
      </div>
      <div className="animate-fade-up grid grid-cols-1 gap-4 lg:grid-cols-2" style={fadeStyle(5)}>
        <GPAChart data={charts.cgpaTrend} />
        <BasketDistributionArea data={charts.basketDistribution} />
      </div>

      {/* Activity + pending */}
      <div className="animate-fade-up grid grid-cols-1 gap-4 lg:grid-cols-2" style={fadeStyle(6)}>
        <RecentActivity activity={recentActivity} />
        <PendingCredits courses={pendingMandatoryCourses} />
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
