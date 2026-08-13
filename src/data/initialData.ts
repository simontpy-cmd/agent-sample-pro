import { Project, DailyTask, CommunityMember, ActivityLog } from '../types';

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Motion Lab',
    description: 'Testing animation loops & micro-interactions for the new mobile interface.',
    category: 'Animation',
    type: 'progress',
    iconBg: 'bg-orange-100',
    iconColor: 'text-[#FF9F1C]',
    iconName: 'Play',
    accentColor: 'bg-orange-500',
    progress: 80,
    statusText: '80% Complete',
    subtasks: [
      { id: 'sub-1', title: 'Frame spring physics interpolation', completed: true },
      { id: 'sub-2', title: 'Haptic feedback trigger curves', completed: true },
      { id: 'sub-3', title: 'Gesture swipe decay animation', completed: true },
      { id: 'sub-4', title: '60fps performance profiling on mobile', completed: false },
    ],
    createdAt: '2 days ago',
    dueDate: 'Today, 6:00 PM',
  },
  {
    id: 'proj-2',
    title: 'Component UX',
    description: 'Finalizing the core design system components and token structure.',
    category: 'Design System',
    type: 'stream',
    iconBg: 'bg-teal-100',
    iconColor: 'text-[#2EC4B6]',
    iconName: 'CheckSquare',
    accentColor: 'bg-teal-500',
    progress: 65,
    statusText: 'Active Stream',
    subtasks: [
      { id: 'sub-201', title: 'Color token spectrum audit', completed: true },
      { id: 'sub-202', title: 'Accessible contrast mapping', completed: true },
      { id: 'sub-203', title: 'Radix UI primitive wrapping', completed: false },
    ],
    createdAt: '4 days ago',
    dueDate: 'Tomorrow',
  },
  {
    id: 'proj-3',
    title: 'Brand Palette & 3D Assets',
    description: 'Building vibrant vector icons and glowing 3D lighting presets.',
    category: 'Visual Design',
    type: 'progress',
    iconBg: 'bg-pink-100',
    iconColor: 'text-[#FF2E63]',
    iconName: 'Palette',
    accentColor: 'bg-[#FF2E63]',
    progress: 92,
    statusText: '92% Complete',
    subtasks: [
      { id: 'sub-301', title: 'Neon aurora gradient mesh', completed: true },
      { id: 'sub-302', title: '3D glassmorphism material shaders', completed: true },
      { id: 'sub-303', title: 'High-res exports for Retina displays', completed: true },
    ],
    createdAt: '1 week ago',
    dueDate: 'Aug 15',
  },
  {
    id: 'proj-4',
    title: 'AI Pulse Pipeline',
    description: 'Real-time creative pulse telemetry and milestone analytics processing.',
    category: 'Engineering',
    type: 'stream',
    iconBg: 'bg-purple-100',
    iconColor: 'text-[#A259FF]',
    iconName: 'Zap',
    accentColor: 'bg-[#A259FF]',
    progress: 45,
    statusText: 'Active Stream',
    subtasks: [
      { id: 'sub-401', title: 'WebSocket pulse heartbeat route', completed: true },
      { id: 'sub-402', title: 'Streak calculation engine', completed: false },
    ],
    createdAt: '3 days ago',
    dueDate: 'Aug 18',
  },
];

export const initialDailyTasks: DailyTask[] = [
  { id: 'dt-1', title: 'Review Motion Lab keyframes', completed: true, xp: 20 },
  { id: 'dt-2', title: 'Export 3 vibrant color swatches', completed: true, xp: 20 },
  { id: 'dt-3', title: 'Update design system tokens', completed: true, xp: 20 },
  { id: 'dt-4', title: 'Log 45-min creative focus sprint', completed: true, xp: 20 },
  { id: 'dt-5', title: 'Provide peer feedback on UI stream', completed: false, xp: 20 },
];

export const initialCommunityMembers: CommunityMember[] = [
  { id: 'cm-1', name: 'Alex Rivera', role: 'Motion Designer', avatarBg: 'bg-[#FF3E83]', streak: 28, pulseScore: 98, avatarInitial: 'AR' },
  { id: 'cm-2', name: 'Elena Chen', role: 'UX Architect', avatarBg: 'bg-[#4D77FF]', streak: 21, pulseScore: 94, avatarInitial: 'EC' },
  { id: 'cm-3', name: 'Marcus Vance', role: '3D Artist', avatarBg: 'bg-[#2EC4B6]', streak: 16, pulseScore: 89, avatarInitial: 'MV' },
  { id: 'cm-4', name: 'Sarah Jenkins', role: 'Product Lead', avatarBg: 'bg-[#FF9F1C]', streak: 14, pulseScore: 86, avatarInitial: 'SJ' },
];

export const initialActivityLogs: ActivityLog[] = [
  { id: 'log-1', time: '10 mins ago', message: 'You completed 4 of 5 daily tasks! Golden badge unlocked soon.', category: 'quest' },
  { id: 'log-2', time: '1 hour ago', message: 'Creative pulse score increased to 94 points.', category: 'streak' },
  { id: 'log-3', time: '3 hours ago', message: 'Motion Lab reached 80% completion status.', category: 'project' },
  { id: 'log-4', time: 'Yesterday', message: 'Maintained a 12-day creative streak consistency!', category: 'milestone' },
];
