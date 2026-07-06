import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CHART_COLORS } from "@/utils/constants";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-hairline bg-paper-raised px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-ink">{label}</p>
      <p className="font-mono-num text-slate">{payload[0].value} credits</p>
    </div>
  );
}

/** Bar chart: credits completed per semester. */
export function CreditsPerSemesterBar({ data }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Credits Per Semester</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={CHART_COLORS.hairline} />
              <XAxis
                dataKey="semester"
                tick={{ fontSize: 12, fill: CHART_COLORS.slate }}
                axisLine={{ stroke: CHART_COLORS.hairline }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: CHART_COLORS.slate }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: CHART_COLORS.goldSoft }} />
              <Bar dataKey="credits" fill={CHART_COLORS.ink} radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
