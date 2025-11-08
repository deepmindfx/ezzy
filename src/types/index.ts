// User and Authentication Types
export interface User {
  id: string;
  studentId: string;
  name: string;
  email: string;
  faculty: string;
  department: string;
  level: string;
  session: string;
  gender: string;
  state: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error?: string;
}

export interface LoginCredentials {
  studentId: string;
  password: string;
  rememberMe: boolean;
}

// Student Information Types
export interface StudentInfo {
  name: string;
  regNo: string;
  faculty: string;
  department: string;
  level: string;
  session: string;
  gender: string;
  state: string;
}

// Academic Types
export type StatusType = 'success' | 'error' | 'warning' | 'info';

export interface AcademicStats {
  schoolFees: {
    status: StatusType;
    text: string;
    actionButton?: {
      text: string;
      onClick: () => void;
    };
  };
  accommodation: {
    status: StatusType;
    text: string;
    actionButton?: {
      text: string;
      onClick: () => void;
    };
  };
  courseRegistration: {
    status: StatusType;
    text: string;
    actionButton?: {
      text: string;
      onClick: () => void;
    };
  };
}

export interface Course {
  code: string;
  title: string;
  unit: number;
  grade?: string;
  score?: number;
}

export interface AcademicRecord {
  id: string;
  studentId: string;
  session: string;
  semester: string;
  courses: Course[];
  gpa: number;
  cgpa: number;
}

// Notice Types
export interface Notice {
  id: string;
  title: string;
  content: string;
  department: string;
  publishedAt: Date;
  priority: 'low' | 'medium' | 'high';
  attachments?: string[];
}

// Navigation Types
export interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  badge?: number;
}

// Component Props Types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  type?: 'text' | 'password' | 'email';
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: boolean;
}

export interface StatusIndicatorProps {
  status: StatusType;
  text: string;
  actionButton?: {
    text: string;
    onClick: () => void;
  };
}

// Layout Component Props
export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

export interface HeaderProps {
  user: {
    name: string;
    avatar?: string;
    studentId: string;
  };
  onMenuToggle: () => void;
  onLogout: () => void;
}

// Page Component Props
export interface LoginPageProps {
  onLogin: (credentials: LoginCredentials) => Promise<void>;
  loading: boolean;
  error?: string;
}

export interface DashboardProps {
  student: StudentInfo;
  stats: AcademicStats;
  notices: Notice[];
}
