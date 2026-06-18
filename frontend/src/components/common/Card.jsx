import React from 'react';
import PropTypes from 'prop-types';

export function Card({ children, className = '', onClick }) {
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      onClick={onClick}
      className={`bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow duration-200 ${onClick ? 'cursor-pointer text-left w-full' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  onClick: PropTypes.func,
};
