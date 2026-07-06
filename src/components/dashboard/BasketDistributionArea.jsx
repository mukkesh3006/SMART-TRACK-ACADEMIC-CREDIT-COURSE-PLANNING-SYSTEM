import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CHART_COLORS } from "@/utils/constants";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const [completed, required] = payload;
  return (
    <div className="rounded-md border border-hairline bg-paper-raised px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-ink">{label}</p>
      <p className="font-mono-num text-slate">
        {completed?.value} / {required?.value} credits
      </p>
    </div>
  );
}

/** Area chart: completed vs. required credits across baskets (Humanities, Science, etc.). */
export function BasketDistributionArea({ data }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Basket Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="requiredFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.hairline} stopOpacity={0.9} />
                  <stop offset="100%" stopColor={CHART_COLORS.hairline} stopOpacity={0.2} />
                </linearGradient>
                <linearGradient id="completedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.gold} stopOpacity={0.8} />
                  <stop offset="100%" stopColor={CHART_COLORS.gold} stopOpacity={0.15} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={CHART_COLORS.hairline} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: CHART_COLORS.slate }}
                axisLine={{ stroke: CHART_COLORS.hairline }}
                tickLine={false}
                interval={0}
              />
              <YAxis
                tick={{ fontSize: 12, fill: CHART_COLORS.slate }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="required"
                stroke={CHART_COLORS.slateLight}
                fill="url(#requiredFill)"
                strokeWidth={1.5}
              />
              <Area
                type="monotone"
                dataKey="completed"
                stroke={CHART_COLORS.gold}
                fill="url(#completedFill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
