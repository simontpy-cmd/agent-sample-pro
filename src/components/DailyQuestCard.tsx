import React, { useState } from 'react';
import { Star, Check, Play, Pause, RotateCcw } from 'lucide-react';
import { DailyTask } from '../types';

interface DailyQuestCardProps {
  tasks: DailyTask[];
  onToggleTask: (taskId: string) => void;
  onSprintCompleted: () => void;
}

export const DailyQuestCard: React.FC<DailyQuestCardProps> = ({
  tasks,
  onToggleTask,
  onSprintCompleted,
}) => {
  const [showTasks, setShowTasks] = useState(false);

  // Focus Timer state for "Start Sprint"
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 min sprint

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const percentage = Math.round((completedCount / (totalCount || 1)) * 100);

  // Timer interval effect
  React.useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (timerActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
      onSprintCompleted();
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timerActive, timeLeft, onSprintCompleted]);

  const toggleTimer = () => {
    setTimerActive(!timerActive);
  };

  const resetTimer = () => {
    setTimerActive(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#FFD166] rounded-[32px] p-6 md:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
      <div>
        {/* Icon */}
        <div className="w-14 h-14 bg-white/30 rounded-3xl flex items-center justify-center text-white mb-6 backdrop-blur-sm">
          <Star className="w-7 h-7 fill-white stroke-white" />
        </div>

        {/* Title & Description */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-2xl font-black text-black">Daily Quest</h3>
          <span className="bg-black/10 text-black text-xs font-black px-2.5 py-1 rounded-full">
            {completedCount}/{totalCount}
          </span>
        </div>

        <p className="text-black/70 font-bold text-sm leading-relaxed mb-6">
          Complete {totalCount} micro-tasks to unlock the Golden Badge.
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-black/10 rounded-full h-2 mb-6 overflow-hidden">
          <div
            className="bg-black h-full rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Micro-tasks list */}
        <div className="mb-6 space-y-2">
          <button
            onClick={() => setShowTasks(!showTasks)}
            className="text-xs font-black text-black uppercase tracking-wider underline hover:opacity-80"
          >
            {showTasks ? 'Hide Sprint Tasks' : 'View Sprint Tasks'}
          </button>

          {showTasks && (
            <div className="mt-3 space-y-2 bg-white/40 p-3 rounded-2xl backdrop-blur-md">
              {tasks.map((task) => (
                <label
                  key={task.id}
                  className="flex items-center justify-between gap-2 p-1.5 rounded-xl hover:bg-white/30 cursor-pointer text-xs font-bold text-black"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => onToggleTask(task.id)}
                      className="hidden"
                    />
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center transition-all ${
                        task.completed ? 'bg-black text-white' : 'border-2 border-black/40 bg-transparent'
                      }`}
                    >
                      {task.completed && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className={task.completed ? 'line-through opacity-60' : ''}>
                      {task.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-black opacity-60">+{task.xp} XP</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Focus Timer Sprint Widget */}
      <div className="mt-auto pt-2">
        {timerActive || timeLeft < 25 * 60 ? (
          <div className="bg-black text-white p-4 rounded-[20px] flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-yellow-400">
                Sprint Active
              </p>
              <p className="text-2xl font-black tracking-wider">{formatTime(timeLeft)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTimer}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white font-bold"
              >
                {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={resetTimer}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setTimerActive(true)}
            className="w-full py-4 bg-black text-white rounded-[20px] font-black text-xs uppercase tracking-widest hover:bg-black/80 transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Start Sprint (25M)
          </button>
        )}
      </div>
    </div>
  );
};
