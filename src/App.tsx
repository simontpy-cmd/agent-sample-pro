import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProjectCard } from './components/ProjectCard';
import { DailyQuestCard } from './components/DailyQuestCard';
import { AnalyticsModal } from './components/AnalyticsModal';
import { NewGoalModal } from './components/NewGoalModal';
import { NotificationsModal } from './components/NotificationsModal';
import { UpgradeModal } from './components/UpgradeModal';
import { CommunitySection } from './components/CommunitySection';
import {
  initialProjects,
  initialDailyTasks,
  initialCommunityMembers,
  initialActivityLogs,
} from './data/initialData';
import { NavTab, Project, DailyTask, ActivityLog } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>(initialDailyTasks);
  const [communityMembers] = useState(initialCommunityMembers);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(initialActivityLogs);

  const [searchQuery, setSearchQuery] = useState('');
  const [streakDays, setStreakDays] = useState(12);
  const [pulseScore, setPulseScore] = useState(94);

  // Modals state
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isNewGoalOpen, setIsNewGoalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  // Subtask toggles
  const handleToggleSubtask = (projectId: string, subtaskId: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedSubtasks = proj.subtasks.map((st) =>
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        const completedCount = updatedSubtasks.filter((s) => s.completed).length;
        const newProgress = Math.round((completedCount / (updatedSubtasks.length || 1)) * 100);

        return {
          ...proj,
          subtasks: updatedSubtasks,
          progress: newProgress,
          statusText: proj.type === 'stream' ? 'Active Stream' : `${newProgress}% Complete`,
        };
      })
    );
  };

  const handleAddSubtask = (projectId: string, title: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const newSubtask = { id: `st-${Date.now()}`, title, completed: false };
        const updatedSubtasks = [...proj.subtasks, newSubtask];
        const completedCount = updatedSubtasks.filter((s) => s.completed).length;
        const newProgress = Math.round((completedCount / updatedSubtasks.length) * 100);

        return {
          ...proj,
          subtasks: updatedSubtasks,
          progress: newProgress,
          statusText: proj.type === 'stream' ? 'Active Stream' : `${newProgress}% Complete`,
        };
      })
    );
  };

  // Daily quest task toggle
  const handleToggleDailyTask = (taskId: string) => {
    setDailyTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
    setPulseScore((prev) => prev + 2);
  };

  // Add new goal
  const handleCreateGoal = (newProjData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProj: Project = {
      ...newProjData,
      id: `proj-${Date.now()}`,
      createdAt: 'Just now',
    };
    setProjects((prev) => [newProj, ...prev]);

    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      time: 'Just now',
      message: `Created new goal: "${newProj.title}"`,
      category: 'project',
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  // Log today's pulse
  const handleLogProgress = () => {
    setPulseScore((prev) => prev + 5);
    setStreakDays((prev) => prev + 1);

    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      time: 'Just now',
      message: 'Logged today creative pulse (+5 pts)',
      category: 'streak',
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  const handleSprintCompleted = () => {
    setPulseScore((prev) => prev + 10);
    alert('🎉 Sprint finished! You earned +10 Pulse XP.');
  };

  // Filter projects by search
  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen bg-[#F7F9FC] flex overflow-hidden text-[#1D1D1F]">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadCount={activityLogs.length}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-6 sm:p-8 md:p-10 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* Top Header */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenNewGoal={() => setIsNewGoalOpen(true)}
          onOpenUpgradeModal={() => setIsUpgradeOpen(true)}
          milestonesCount={projects.length}
        />

        {/* Dashboard View */}
        {(activeTab === 'dashboard' || activeTab === 'projects') && (
          <>
            {/* Hero Banner Banner */}
            <HeroBanner
              streakDays={streakDays}
              pulseScore={pulseScore}
              onOpenAnalytics={() => setIsAnalyticsOpen(true)}
              onLogProgress={handleLogProgress}
            />

            {/* Grid of Cards matching Vibrant Palette theme */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-12">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onToggleSubtask={handleToggleSubtask}
                  onAddSubtask={handleAddSubtask}
                />
              ))}

              {/* Yellow Daily Quest Card */}
              <DailyQuestCard
                tasks={dailyTasks}
                onToggleTask={handleToggleDailyTask}
                onSprintCompleted={handleSprintCompleted}
              />
            </section>
          </>
        )}

        {/* Analytics View */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 pb-12">
            <HeroBanner
              streakDays={streakDays}
              pulseScore={pulseScore}
              onOpenAnalytics={() => setIsAnalyticsOpen(true)}
              onLogProgress={handleLogProgress}
            />

            <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
              <h2 className="text-2xl font-black mb-4">Detailed Creative Telemetry</h2>
              <p className="text-gray-500 font-medium text-sm mb-6">
                Your output consistency is in the top 5% of all active guild members.
              </p>
              <button
                onClick={() => setIsAnalyticsOpen(true)}
                className="bg-[#FF2E63] text-white px-6 py-3 rounded-2xl font-black text-xs uppercase"
              >
                Open Full Analytics Modal
              </button>
            </div>
          </div>
        )}

        {/* Community Tab */}
        {(activeTab === 'community' || activeTab === 'dashboard') && (
          <section className="pt-4 pb-12">
            <CommunitySection members={communityMembers} />
          </section>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm max-w-2xl">
            <h2 className="text-2xl font-black text-[#1D1D1F] mb-4">Profile & Preferences</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-white font-bold text-xl flex items-center justify-center">
                JD
              </div>
              <div>
                <h3 className="text-lg font-black">Jordan Vance</h3>
                <p className="text-xs text-gray-400 font-bold">jordan.vance@creativepulse.io</p>
              </div>
            </div>

            <div className="space-y-4 text-xs font-bold text-gray-600">
              <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                <span>Theme Palette</span>
                <span className="text-[#FF2E63] font-black uppercase">Vibrant Palette (Active)</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                <span>Current Streak</span>
                <span className="text-blue-600 font-black">{streakDays} Days Consistent</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Interactive Modals */}
      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        streakDays={streakDays}
        pulseScore={pulseScore}
        activityLogs={activityLogs}
      />

      <NewGoalModal
        isOpen={isNewGoalOpen}
        onClose={() => setIsNewGoalOpen(false)}
        onCreateGoal={handleCreateGoal}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        logs={activityLogs}
      />

      <UpgradeModal
        isOpen={isUpgradeOpen}
        onClose={() => setIsUpgradeOpen(false)}
      />
    </div>
  );
}
