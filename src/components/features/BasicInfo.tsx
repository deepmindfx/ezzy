import React from 'react';
import { User, BookOpen, Calendar, MapPin } from 'lucide-react';
import { Card, Button } from '../ui';
import type { StudentInfo } from '../../types';

interface BasicInfoProps {
  student: StudentInfo;
  onViewProfile: () => void;
}

const BasicInfo: React.FC<BasicInfoProps> = ({ student, onViewProfile }) => {
  const infoItems = [
    {
      label: 'Registration Number',
      value: student.regNo,
      icon: User,
    },
    {
      label: 'Faculty',
      value: student.faculty,
      icon: BookOpen,
    },
    {
      label: 'Department',
      value: student.department,
      icon: BookOpen,
    },
    {
      label: 'Level',
      value: student.level,
      icon: Calendar,
    },
    {
      label: 'Session',
      value: student.session,
      icon: Calendar,
    },
    {
      label: 'Gender',
      value: student.gender,
      icon: User,
    },
    {
      label: 'State',
      value: student.state,
      icon: MapPin,
    },
  ];

  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
          <p className="text-gray-600 mt-1">Your personal and academic details</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onViewProfile}>
          View Profile
        </Button>
      </div>

      <div className="space-y-4">
        {infoItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-green-50 rounded-lg flex items-center justify-center">
                  <IconComponent className="h-4 w-4 text-[#5FAE45]" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">{item.label}</p>
                <p className="text-sm font-medium text-gray-900 truncate">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default BasicInfo;
