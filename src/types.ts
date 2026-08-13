export type NavTab = 'dashboard' | 'analytics' | 'projects' | 'community' | 'settings';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'progress' | 'stream' | 'quest';
  iconBg: string;
  iconColor: string;
  iconName: string;
  accentColor: string;
  progress: number;
  statusText: string;
  cardBg?: string;
  textColor?: string;
  subtasks: Subtask[];
  createdAt: string;
  dueDate: string;
}

export interface DailyTask {
  id: string;
  title: string;
  completed: boolean;
  xp: number;
}

export interface CommunityMember {
  id: string;
  name: string;
  role: string;
  avatarBg: string;
  streak: number;
  pulseScore: number;
  avatarInitial: string;
}

export interface ActivityLog {
  id: string;
  time: string;
  message: string;
  category: 'milestone' | 'streak' | 'project' | 'quest';
}
