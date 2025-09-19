// components/TaskProgressCircle.js
import React from 'react';

const TaskProgressCircle = ({ total, completed }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const strokeDasharray = 283;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * percentage) / 100;

  return (
    <div style={{ width: 150, height: 150, position: 'relative' }}>
      <svg width="150" height="150">
        <circle
          cx="75"
          cy="75"
          r="45"
          stroke="#e5e7eb"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="75"
          cy="75"
          r="45"
          stroke="#10b981"
          strokeWidth="10"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform="rotate(-90 75 75)"
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="22"
          fontWeight="bold"
          fill="#1f2937"
        >
          {percentage}%
        </text>
      </svg>
      <div style={{ textAlign: 'center', marginTop: 10 }}>
        Completed Tasks
      </div>
    </div>
  );
};

export default TaskProgressCircle;
