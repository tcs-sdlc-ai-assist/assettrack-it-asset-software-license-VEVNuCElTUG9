import React from 'react';
import PropTypes from 'prop-types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card } from '../common/Card';

const COLORS = ['#10B981', '#EF4444'];

export function ComplianceChart({ data }) {
  const compliantAssets = data?.compliantAssets ?? 0;
  const nonCompliantAssets = data?.nonCompliantAssets ?? 0;
  const total = compliantAssets + nonCompliantAssets;
  const percentage = total > 0 ? Math.round((compliantAssets / total) * 100) : 0;

  const chartData = [
    { name: 'Compliant', value: compliantAssets },
    { name: 'Non-Compliant', value: nonCompliantAssets },
  ];

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-neutral-800">
        Compliance Overview
      </h3>
      <div className="relative h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} assets`, name]}
              contentStyle={{
                borderRadius: '0.5rem',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => (
                <span className="text-sm text-neutral-600">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="text-center" style={{ marginBottom: '2rem' }}>
            <span className="block text-3xl font-bold text-neutral-900">
              {percentage}%
            </span>
            <span className="text-xs text-neutral-500">Compliant</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

ComplianceChart.propTypes = {
  data: PropTypes.shape({
    compliantAssets: PropTypes.number,
    nonCompliantAssets: PropTypes.number,
  }).isRequired,
};
