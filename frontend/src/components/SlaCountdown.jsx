import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

/**
 * Computes the remaining time between now and a deadline.
 * @param {string|number} deadline - ISO string or timestamp
 * @returns {{ total: number, days: number, hours: number, minutes: number, seconds: number }}
 */
function getTimeRemaining(deadline) {
  const total = new Date(deadline).getTime() - Date.now();
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { total, days, hours, minutes, seconds };
}

const colorVariants = {
  green: 'text-success',
  yellow: 'text-warning',
  red: 'text-error',
};

/**
 * Determines the urgency color based on remaining milliseconds.
 * @param {number} totalMs - remaining time in milliseconds
 * @returns {'green'|'yellow'|'red'}
 */
function getUrgency(totalMs) {
  const hoursLeft = totalMs / (1000 * 60 * 60);
  if (hoursLeft > 24) return 'green';
  if (hoursLeft >= 4) return 'yellow';
  return 'red';
}

export function SlaCountdown({ deadline }) {
  const [remaining, setRemaining] = useState(() => getTimeRemaining(deadline));

  useEffect(() => {
    setRemaining(getTimeRemaining(deadline));

    const intervalId = setInterval(() => {
      setRemaining(getTimeRemaining(deadline));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [deadline]);

  if (remaining.total <= 0) {
    return (
      <span
        role="status"
        className="inline-flex items-center rounded-full bg-error-light px-2.5 py-0.5 text-xs font-semibold text-error"
      >
        OVERDUE
      </span>
    );
  }

  const urgency = getUrgency(remaining.total);
  const colorClass = colorVariants[urgency];

  const display =
    remaining.days >= 1
      ? `${remaining.days}d ${remaining.hours}h ${remaining.minutes}m`
      : `${remaining.hours}h ${remaining.minutes}m ${remaining.seconds}s`;

  return (
    <span role="status" className={`text-sm font-medium ${colorClass}`}>
      {display}
    </span>
  );
}

SlaCountdown.propTypes = {
  deadline: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
