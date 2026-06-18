import React from 'react';
import PropTypes from 'prop-types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../common/Card';

export function ExceptionTrendBar({ data }) {
  const trendData = data?.trendData ?? [];

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-neutral-800">
        Exception Trends
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={trendData}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: '#525252' }}
              axisLine={{ stroke: '#d4d4d4' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#525252' }}
              axisLine={{ stroke: '#d4d4d4' }}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '0.5rem',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
              formatter={(value) => [`${value}`, 'Exceptions']}
            />
            <Bar
              dataKey="exceptions"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

ExceptionTrendBar.propTypes = {
  data: PropTypes.shape({
    trendData: PropTypes.arrayOf(
      PropTypes.shape({
        month: PropTypes.string.isRequired,
        exceptions: PropTypes.number.isRequired,
      }),
    ),
  }).isRequired,
};
