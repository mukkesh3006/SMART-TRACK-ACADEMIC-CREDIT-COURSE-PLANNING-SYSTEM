import { BASKET_COLORS, CHART_COLORS } from "@/utils/constants";

/** Remaining credits needed to graduate. */
export function calculateRemainingCredits({ completed, required }) {
  return Math.max(required - completed, 0);
}

/** Percentage of graduation requirement completed, clamped to [0, 100]. */
export function calculateGraduationProgress({ completed, required }) {
  if (!required) return 0;
  return Math.min(Math.round((completed / required) * 100), 100);
}

/** Percentage complete for a single basket. */
export function calculateBasketProgress({ completed, required }) {
  if (!required) return 0;
  return Math.min(Math.round((completed / required) * 100), 100);
}

/** Format a credits value consistently across the dashboard, e.g. 94 -> "94". */
export function formatCredits(value) {
  return Number(value ?? 0).toLocaleString();
}

/** Format CGPA to two decimal places, e.g. 8.4 -> "8.40". */
export function formatCGPA(value) {
  return Number(value ?? 0).toFixed(2);
}

/**
 * Builds the 3-segment dataset for the Credit Progress pie chart:
 * Completed / Ongoing (current semester) / Remaining.
 */
export function buildCreditProgressPieData({ completed, current, required }) {
  const remaining = Math.max(required - completed - current, 0);

  return [
    { name: "Completed", value: completed, color: CHART_COLORS.verified },
    { name: "Ongoing", value: current, color: CHART_COLORS.gold },
    { name: "Remaining", value: remaining, color: CHART_COLORS.hairline },
  ];
}

/** Passes through the credits-per-semester series in chart-ready shape. */
export function buildCreditsPerSemesterData(creditsPerSemester = []) {
  return creditsPerSemester.map((entry) => ({
    semester: entry.semester,
    credits: entry.credits,
  }));
}

/** Passes through the CGPA trend series in chart-ready shape. */
export function buildCGPATrendData(cgpaTrend = []) {
  return cgpaTrend.map((entry) => ({
    semester: entry.semester,
    cgpa: entry.cgpa,
  }));
}

/**
 * Builds basket distribution data for the area chart, attaching a stable
 * color per basket and a computed completion percentage.
 */
export function buildBasketDistributionData(baskets = []) {
  return baskets.map((basket, index) => ({
    name: basket.name,
    completed: basket.completed,
    required: basket.required,
    remaining: calculateRemainingCredits({
      completed: basket.completed,
      required: basket.required,
    }),
    percentage: calculateBasketProgress(basket),
    color: BASKET_COLORS[index % BASKET_COLORS.length],
  }));
}

/**
 * Derives per-basket display values (remaining, percentage, status) without
 * mutating the raw course lists — used by the Basket Tracking page.
 */
export function deriveBasketViewModel(basket) {
  const remaining = calculateRemainingCredits(basket);
  const percentage = calculateBasketProgress(basket);
  const isComplete = remaining === 0 && basket.required > 0;

  let status = "Not Started";
  if (isComplete) status = "Completed";
  else if (basket.completed > 0) status = "In Progress";

  return {
    ...basket,
    remaining,
    percentage,
    isComplete,
    status,
  };
}

export const BASKET_SORT_OPTIONS = [
  { value: "highest", label: "Highest completion" },
  { value: "lowest", label: "Lowest completion" },
  { value: "alphabetical", label: "Alphabetical" },
];

/** Sorts derived basket view-models by completion percentage or name. */
export function sortBaskets(baskets = [], sortBy = "alphabetical") {
  const sorted = [...baskets];

  switch (sortBy) {
    case "highest":
      return sorted.sort((a, b) => b.percentage - a.percentage);
    case "lowest":
      return sorted.sort((a, b) => a.percentage - b.percentage);
    case "alphabetical":
    default:
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
}

/** Aggregates totals across all baskets for the Basket page summary row. */
export function calculateOverallBasketTotals(baskets = []) {
  const totals = baskets.reduce(
    (acc, basket) => ({
      completed: acc.completed + basket.completed,
      required: acc.required + basket.required,
    }),
    { completed: 0, required: 0 }
  );

  return {
    ...totals,
    remaining: calculateRemainingCredits(totals),
    percentage: calculateGraduationProgress(totals),
    basketsComplete: baskets.filter((b) => calculateRemainingCredits(b) === 0 && b.required > 0)
      .length,
    totalBaskets: baskets.length,
  };
}

/**
 * Flattens all baskets' completed + pending courses into a single table-row
 * shape for the Basket Course Table. Kept out of the component so the table
 * only ever renders rows it's handed.
 */
export function buildBasketCourseRows(baskets = []) {
  const rows = [];

  for (const basket of baskets) {
    for (const course of basket.completedCourses ?? []) {
      rows.push({
        id: course.id,
        code: course.code,
        name: course.name,
        credits: course.credits,
        basket: basket.name,
        status: "Completed",
        grade: course.grade,
        semester: course.semester,
      });
    }
    for (const course of basket.pendingCourses ?? []) {
      rows.push({
        id: course.id,
        code: course.code,
        name: course.name,
        credits: course.credits,
        basket: basket.name,
        status: "Pending",
        grade: null,
        semester: null,
      });
    }
  }

  return rows;
}

/**
 * Filters course table rows by selected basket and a free-text search term
 * (matches course code or name, case-insensitive).
 */
export function filterBasketCourseRows(rows = [], { basketFilter = "All", searchTerm = "" } = {}) {
  const term = searchTerm.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesBasket = basketFilter === "All" || row.basket === basketFilter;
    const matchesSearch =
      term.length === 0 ||
      row.code.toLowerCase().includes(term) ||
      row.name.toLowerCase().includes(term);
    return matchesBasket && matchesSearch;
  });
}

export function deriveDashboardViewModel(raw) {
  if (!raw) return null;

  const { credits, cgpa, cgpaTrend, creditsPerSemester, baskets } = raw;
  const remaining = calculateRemainingCredits(credits);
  const graduationProgress = calculateGraduationProgress(credits);

  return {
    student: raw.student,
    credits: {
      ...credits,
      remaining,
    },
    cgpa,
    graduationProgress,
    charts: {
      creditProgressPie: buildCreditProgressPieData({ ...credits }),
      creditsPerSemester: buildCreditsPerSemesterData(creditsPerSemester),
      cgpaTrend: buildCGPATrendData(cgpaTrend),
      basketDistribution: buildBasketDistributionData(baskets),
    },
    recentCourses: raw.recentCourses ?? [],
    pendingMandatoryCourses: raw.pendingMandatoryCourses ?? [],
    upcomingPlannedCourses: raw.upcomingPlannedCourses ?? [],
  };
}
