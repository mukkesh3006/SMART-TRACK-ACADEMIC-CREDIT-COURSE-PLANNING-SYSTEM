import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CHART_COLORS } from "@/utils/constants";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-hairline bg-paper-raised px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-ink">{label}</p>
      <p className="font-mono-num text-slate">CGPA {payload[0].value.toFixed(2)}</p>
    </div>
  );
}

/** Line chart: CGPA trend across completed semesters. */
export function GPAChart({ data }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CGPA Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={CHART_COLORS.hairline} />
              <XAxis
                dataKey="semester"
                tick={{ fontSize: 12, fill: CHART_COLORS.slate }}
                axisLine={{ stroke: CHART_COLORS.hairline }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 10]}
                tick={{ fontSize: 12, fill: CHART_COLORS.slate }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="cgpa"
                stroke={CHART_COLORS.gold}
                strokeWidth={2.5}
                dot={{ r: 4, fill: CHART_COLORS.gold, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
