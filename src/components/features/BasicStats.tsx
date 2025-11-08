import React from 'react';
import { Card, StatusIndicator } from '../ui';
import type { AcademicStats } from '../../types';

interface BasicStatsProps {
  stats: AcademicStats;
}

const BasicStats: React.FC<BasicStatsProps> = ({ stats }) => {
  const statsItems = [
    {
      title: 'School Fees',
      description: 'Payment status for current session',
      ...stats.schoolFees,
    },
    {
      title: 'Accommodation',
      description: 'Hostel booking status',
      ...stats.accommodation,
    },
    {
      title: 'Course Registration',
      description: 'Course enrollment status',
      ...stats.courseRegistration,
    },
  ];

  return (
    <Card className="h-full">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Basic Stats</h2>
        <p className="text-gray-600 mt-1">Quick overview of your academic status</p>
      </div>

      <div className="space-y-6">
        {statsItems.map((item, index) => (
          <div key={index} className="space-y-2">
            <div>
              <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>
            <StatusIndicator
              status={item.status}
              text={item.text}
              actionButton={item.actionButton}
            />
          </div>
        ))}
      </div>
    </Card>
  );
};

export default BasicStats;
