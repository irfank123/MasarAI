'use client';

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { ProgressMetric } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ProgressChartProps {
  data: ProgressMetric[];
}

const skillAreaColors = {
  'Fine Motor': '#3b82f6', // blue
  'Gross Motor': '#10b981', // green
  'Communication': '#f59e0b', // amber
  'Social Skills': '#ef4444' // red
};

export default function ProgressChart({ data }: ProgressChartProps) {
  // Group data by date and skill area
  const chartData = data.reduce((acc, metric) => {
    const dateEntry = acc.find(entry => entry.date === metric.date);
    
    if (dateEntry) {
      dateEntry[metric.skillArea] = metric.score;
    } else {
      acc.push({
        date: metric.date,
        [metric.skillArea]: metric.score
      });
    }
    
    return acc;
  }, [] as any[]);

  // Sort by date
  chartData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Get unique skill areas from the data
  const skillAreas = [...new Set(data.map(metric => metric.skillArea))];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{formatDate(label)}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(2)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              domain={[-1, 1]}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => value.toFixed(1)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {skillAreas.map((skillArea) => (
              <Line
                key={skillArea}
                type="monotone"
                dataKey={skillArea}
                stroke={skillAreaColors[skillArea as keyof typeof skillAreaColors]}
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 text-sm text-muted-foreground">
          <p>Score Range: -1 (Needs Improvement) to 1 (Excellent Progress)</p>
        </div>
      </CardContent>
    </Card>
  );
}