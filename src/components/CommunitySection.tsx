import React from 'react';
import { Award, Flame, Users, Sparkles, MessageCircle } from 'lucide-react';
import { CommunityMember } from '../types';

interface CommunitySectionProps {
  members: CommunityMember[];
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({ members }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-[#1D1D1F] tracking-tight">
            Creative Community Leaderboard
          </h2>
          <p className="text-xs md:text-sm font-bold text-gray-400 mt-1">
            Collaborators maintaining high pulse scores this week
          </p>
        </div>
        <span className="bg-pink-50 text-pink-600 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          Active Guild
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {members.map((member, idx) => (
          <div
            key={member.id}
            className="bg-white rounded-[28px] p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center relative overflow-hidden transition-all hover:shadow-md"
          >
            {idx === 0 && (
              <span className="absolute top-3 right-3 bg-yellow-400 text-black p-1 rounded-full text-[10px] font-black">
                <Award className="w-3.5 h-3.5" />
              </span>
            )}

            <div
              className={`w-16 h-16 rounded-full ${member.avatarBg} text-white font-black text-lg flex items-center justify-center shadow-md mb-4 border-2 border-white`}
            >
              {member.avatarInitial}
            </div>

            <h3 className="text-lg font-black text-[#1D1D1F]">{member.name}</h3>
            <p className="text-xs font-semibold text-gray-400 mb-4">{member.role}</p>

            <div className="w-full bg-gray-50 rounded-2xl p-3 flex items-center justify-around text-xs font-bold border border-gray-100">
              <div className="flex items-center gap-1 text-orange-500">
                <Flame className="w-4 h-4 fill-current" />
                <span>{member.streak}d</span>
              </div>
              <div className="w-px h-4 bg-gray-200" />
              <div className="flex items-center gap-1 text-purple-600">
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
                <span>{member.pulseScore} pts</span>
              </div>
            </div>

            <button className="mt-4 w-full py-2.5 bg-gray-100 hover:bg-pink-50 hover:text-pink-600 rounded-xl font-black text-xs transition-colors flex items-center justify-center gap-2">
              <MessageCircle className="w-3.5 h-3.5" />
              Cheer Pulse
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
