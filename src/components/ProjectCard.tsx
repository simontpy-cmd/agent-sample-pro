import React, { useState } from 'react';
import { Play, CheckSquare, Zap, Palette, Check, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onToggleSubtask: (projectId: string, subtaskId: string) => void;
  onAddSubtask: (projectId: string, title: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onToggleSubtask,
  onAddSubtask,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [showAddInput, setShowAddInput] = useState(false);

  // Icon selector based on name
  const renderIcon = () => {
    switch (project.iconName) {
      case 'Play':
        return <Play className="w-7 h-7 fill-current" />;
      case 'CheckSquare':
        return <CheckSquare className="w-7 h-7 stroke-[2.5]" />;
      case 'Zap':
        return <Zap className="w-7 h-7 fill-current" />;
      case 'Palette':
        return <Palette className="w-7 h-7 stroke-[2.5]" />;
      default:
        return <Play className="w-7 h-7 fill-current" />;
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    onAddSubtask(project.id, newSubtaskTitle.trim());
    setNewSubtaskTitle('');
    setShowAddInput(false);
  };

  const completedCount = project.subtasks.filter((s) => s.completed).length;
  const totalCount = project.subtasks.length;

  return (
    <div className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col transition-all hover:shadow-md">
      {/* Icon & Category */}
      <div className="flex items-start justify-between mb-6">
        <div className={`w-14 h-14 ${project.iconBg} rounded-3xl flex items-center justify-center ${project.iconColor}`}>
          {renderIcon()}
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full">
          {project.category}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="text-2xl font-black text-[#1D1D1F] mb-2">{project.title}</h3>
      <p className="text-gray-400 font-medium text-sm leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Subtasks Accordion Toggle */}
      <div className="mb-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-between w-full text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors py-1"
        >
          <span>
            Tasks ({completedCount}/{totalCount})
          </span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
            {project.subtasks.map((task) => (
              <label
                key={task.id}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors text-xs font-semibold text-[#1D1D1F]"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleSubtask(project.id, task.id)}
                  className="hidden"
                />
                <div
                  className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span className={task.completed ? 'line-through text-gray-400' : ''}>
                  {task.title}
                </span>
              </label>
            ))}

            {showAddInput ? (
              <form onSubmit={handleAddSubmit} className="flex gap-2 mt-2">
                <input
                  type="text"
                  autoFocus
                  placeholder="New task..."
                  value={newSubtaskTitle}
                  onChange={(e) => setNewSubtaskTitle(e.target.value)}
                  className="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
                <button
                  type="submit"
                  className="text-xs bg-black text-white px-3 py-1.5 rounded-lg font-bold"
                >
                  Add
                </button>
              </form>
            ) : (
              <button
                onClick={() => setShowAddInput(true)}
                className="flex items-center gap-1.5 text-xs text-pink-600 font-bold hover:underline mt-2 pt-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add task
              </button>
            )}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-6">
        <span
          className={`text-[10px] font-black uppercase tracking-widest ${
            project.type === 'stream' ? 'text-teal-600' : 'text-orange-500'
          }`}
        >
          {project.type === 'stream' ? 'Active Stream' : `${project.progress}% Complete`}
        </span>

        {project.type === 'stream' ? (
          <div className="flex space-x-1 items-end h-4">
            <div className="w-1 bg-teal-500 rounded-full h-1/2 animate-bounce" />
            <div className="w-1 bg-teal-500 rounded-full h-full animate-bounce [animation-delay:0.2s]" />
            <div className="w-1 bg-teal-500 rounded-full h-2/3 animate-bounce [animation-delay:0.4s]" />
            <div className="w-1 bg-teal-500 rounded-full h-3/4 animate-bounce [animation-delay:0.1s]" />
          </div>
        ) : (
          <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full ${project.accentColor} rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(255,159,28,0.4)]`}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
