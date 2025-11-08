import React from 'react';
import { Calendar, AlertCircle, Clock } from 'lucide-react';
import { Card, Button } from '../ui';
import { clsx } from 'clsx';
import type { Notice } from '../../types';

interface NoticeBoardProps {
  notices: Notice[];
  onViewAll: () => void;
}

const NoticeBoard: React.FC<NoticeBoardProps> = ({ notices, onViewAll }) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  const getPriorityColor = (priority: Notice['priority']) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'low':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getPriorityIcon = (priority: Notice['priority']) => {
    switch (priority) {
      case 'high':
        return AlertCircle;
      case 'medium':
        return Clock;
      case 'low':
        return Calendar;
      default:
        return Calendar;
    }
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Notice Board</h2>
          <p className="text-gray-600 mt-1">Latest announcements and updates</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onViewAll}>
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {notices.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No recent notices</p>
          </div>
        ) : (
          notices.slice(0, 5).map((notice) => {
            const PriorityIcon = getPriorityIcon(notice.priority);
            
            return (
              <div
                key={notice.id}
                className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className={clsx(
                  'flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center',
                  getPriorityColor(notice.priority)
                )}>
                  <PriorityIcon className="h-4 w-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {notice.title}
                    </h3>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                      {formatDate(notice.publishedAt)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 line-clamp-2 mb-1">
                    {notice.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {notice.department}
                    </span>
                    {notice.attachments && notice.attachments.length > 0 && (
                      <span className="text-xs text-[#5FAE45] bg-green-50 px-2 py-1 rounded-full">
                        {notice.attachments.length} attachment{notice.attachments.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
};

export default NoticeBoard;
