interface NoticeCardProps {
  title: string;
  department: string;
  content: string;
  timeAgo: string;
  logo?: string;
  className?: string;
}

export default function NoticeCard({ 
  title, 
  department, 
  content, 
  timeAgo, 
  logo = '/images/fcat-logo.png',
  className = '' 
}: NoticeCardProps) {
  return (
    <div className={`bg-gray-50 rounded-lg p-4 ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <img
            src={logo}
            alt="EZZY Logo"
            className="w-6 h-6 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden w-6 h-6 bg-gradient-to-br from-[#5FAE45] to-[#4d8f37] rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">EZZY</span>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-semibold text-gray-900 truncate">{title}</p>
            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{timeAgo}</span>
          </div>
          <p className="text-xs text-gray-500 mb-2">{department}</p>
          <p className="text-xs text-gray-700 leading-relaxed font-bold line-clamp-3">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}
