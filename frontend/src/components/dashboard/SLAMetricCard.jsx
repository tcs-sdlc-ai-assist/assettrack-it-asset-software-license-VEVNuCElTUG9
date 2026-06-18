import React from 'react';
import PropTypes from 'prop-types';
import { Card } from '../common/Card';

const TrendUpIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
    />
  </svg>
);

TrendUpIcon.propTypes = { className: PropTypes.string };

const TrendDownIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 015.834 5.519l2.74 1.22m0 0l-5.94 2.28m5.94-2.28l-2.28-5.941"
    />
  </svg>
);

TrendDownIcon.propTypes = { className: PropTypes.string };

const ClockIcon = ({ className = 'w-6 h-6' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

ClockIcon.propTypes = { className: PropTypes.string };

const ExclamationTriangleIcon = ({ className = 'w-6 h-6' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
    />
  </svg>
);

ExclamationTriangleIcon.propTypes = { className: PropTypes.string };

const metrics = [
  {
    key: 'avgReviewTime',
    label: 'Avg Review Time',
    unit: 'hrs',
    Icon: ClockIcon,
    iconColor: 'text-primary-600',
    trendKey: 'avgReviewTimeTrend',
  },
  {
    key: 'pendingExceptions',
    label: 'Pending Exceptions',
    unit: '',
    Icon: ClockIcon,
    iconColor: 'text-warning',
    trendKey: 'pendingExceptionsTrend',
  },
  {
    key: 'resolvedExceptions',
    label: 'Resolved Exceptions',
    unit: '',
    Icon: ClockIcon,
    iconColor: 'text-success',
    trendKey: 'resolvedExceptionsTrend',
  },
  {
    key: 'slaBreaches',
    label: 'SLA Breaches',
    unit: '',
    Icon: ExclamationTriangleIcon,
    iconColor: 'text-error',
    trendKey: 'slaBreachesTrend',
    highlight: true,
  },
];

const trendDirections = {
  up: { Icon: TrendUpIcon, color: 'text-success' },
  down: { Icon: TrendDownIcon, color: 'text-error' },
};

export function SLAMetricCard({ data }) {
  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-neutral-800">
        SLA Metrics
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {metrics.map((metric) => {
          const value = data?.[metric.key] ?? 0;
          const trend = data?.[metric.trendKey] ?? null;
          const isBreachHighlight = metric.highlight && value > 0;

          return (
            <div
              key={metric.key}
              className={`flex items-start gap-3 rounded-lg border p-4 transition-shadow duration-200 hover:shadow-card-hover ${
                isBreachHighlight
                  ? 'border-error/30 bg-error-light'
                  : 'border-neutral-200 bg-white'
              }`}
            >
              <div
                className={`flex-shrink-0 rounded-lg p-2 ${
                  isBreachHighlight ? 'bg-error/10' : 'bg-neutral-100'
                }`}
              >
                <metric.Icon
                  className={`h-5 w-5 ${
                    isBreachHighlight ? 'text-error' : metric.iconColor
                  }`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-neutral-500">
                  {metric.label}
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span
                    className={`text-2xl font-bold ${
                      isBreachHighlight ? 'text-error' : 'text-neutral-900'
                    }`}
                  >
                    {value}
                  </span>
                  {metric.unit && (
                    <span className="text-sm text-neutral-500">
                      {metric.unit}
                    </span>
                  )}
                </div>
                {trend && trendDirections[trend] && (
                  <div
                    className={`mt-1 flex items-center gap-0.5 text-xs font-medium ${trendDirections[trend].color}`}
                  >
                    {React.createElement(trendDirections[trend].Icon, {
                      className: 'h-3.5 w-3.5',
                    })}
                    <span>{trend === 'up' ? 'Trending up' : 'Trending down'}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

SLAMetricCard.propTypes = {
  data: PropTypes.shape({
    avgReviewTime: PropTypes.number,
    avgReviewTimeTrend: PropTypes.oneOf(['up', 'down']),
    pendingExceptions: PropTypes.number,
    pendingExceptionsTrend: PropTypes.oneOf(['up', 'down']),
    resolvedExceptions: PropTypes.number,
    resolvedExceptionsTrend: PropTypes.oneOf(['up', 'down']),
    slaBreaches: PropTypes.number,
    slaBreachesTrend: PropTypes.oneOf(['up', 'down']),
  }).isRequired,
};
