import React, { useState } from 'react';
import { X, Sparkles, Play, CheckSquare, Zap, Palette } from 'lucide-react';
import { Project } from '../types';

interface NewGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGoal: (newProject: Omit<Project, 'id' | 'createdAt'>) => void;
}

export const NewGoalModal: React.FC<NewGoalModalProps> = ({
  isOpen,
  onClose,
  onCreateGoal,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Animation');
  const [type, setType] = useState<'progress' | 'stream'>('progress');
  const [colorTheme, setColorTheme] = useState('orange');
  const [dueDate, setDueDate] = useState('This week');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    let iconBg = 'bg-orange-100';
    let iconColor = 'text-[#FF9F1C]';
    let iconName = 'Play';
    let accentColor = 'bg-orange-500';

    if (colorTheme === 'teal') {
      iconBg = 'bg-teal-100';
      iconColor = 'text-[#2EC4B6]';
      iconName = 'CheckSquare';
      accentColor = 'bg-teal-500';
    } else if (colorTheme === 'pink') {
      iconBg = 'bg-pink-100';
      iconColor = 'text-[#FF2E63]';
      iconName = 'Palette';
      accentColor = 'bg-[#FF2E63]';
    } else if (colorTheme === 'purple') {
      iconBg = 'bg-purple-100';
      iconColor = 'text-[#A259FF]';
      iconName = 'Zap';
      accentColor = 'bg-[#A259FF]';
    }

    onCreateGoal({
      title: title.trim(),
      description: description.trim() || 'Custom goal creative sprint.',
      category,
      type,
      iconBg,
      iconColor,
      iconName,
      accentColor,
      progress: 0,
      statusText: type === 'stream' ? 'Active Stream' : '0% Complete',
      subtasks: [
        { id: `st-init-1`, title: 'Define key scope & milestones', completed: false },
        { id: `st-init-2`, title: 'First prototype draft', completed: false },
      ],
      dueDate,
    });

    // Reset
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-[36px] p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 text-gray-500 hover:text-black flex items-center justify-center font-bold"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[#FF2E63] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-pink-200">
            <Sparkles className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#1D1D1F]">Create Goal</h2>
            <p className="text-xs font-bold text-gray-400">Add a new creative milestone</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-black text-[#1D1D1F] uppercase tracking-wider mb-1.5">
              Goal Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Mobile Design Sprint"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-[#1D1D1F] uppercase tracking-wider mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              placeholder="What are the key deliverables?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-pink-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black text-[#1D1D1F] uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3 py-3 text-xs font-bold focus:ring-2 focus:ring-pink-500"
              >
                <option value="Animation">Animation</option>
                <option value="Design System">Design System</option>
                <option value="Visual Design">Visual Design</option>
                <option value="Engineering">Engineering</option>
                <option value="Product Strategy">Product Strategy</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#1D1D1F] uppercase tracking-wider mb-1.5">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'progress' | 'stream')}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3 py-3 text-xs font-bold focus:ring-2 focus:ring-pink-500"
              >
                <option value="progress">Progress Bar</option>
                <option value="stream">Live Active Stream</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-[#1D1D1F] uppercase tracking-wider mb-1.5">
              Color Theme Accent
            </label>
            <div className="flex gap-3">
              {[
                { id: 'orange', bg: 'bg-[#FF9F1C]', label: 'Orange' },
                { id: 'teal', bg: 'bg-[#2EC4B6]', label: 'Teal' },
                { id: 'pink', bg: 'bg-[#FF2E63]', label: 'Pink' },
                { id: 'purple', bg: 'bg-[#A259FF]', label: 'Purple' },
              ].map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setColorTheme(c.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-black text-white ${c.bg} transition-all ${
                    colorTheme === c.id ? 'ring-4 ring-offset-2 ring-pink-500 scale-105' : 'opacity-70'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-2xl font-bold text-xs text-gray-500 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#FF2E63] text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-all"
            >
              Save Goal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
