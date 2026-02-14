import React, { useState } from 'react';
import { VideoCallComponent } from '../../components/video/VideoCallComponent';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Phone, 
  Video, 
  Users, 
  Clock, 
  Calendar,
  History,
  Plus,
  Search,
  Star,
  PhoneCall,
  Video as VideoIcon,
  MessageSquare,
  Share2,
  MoreVertical,
  UserPlus,
  ChevronRight
} from 'lucide-react';

interface VideoPageProps {
  onEndCall?: () => void;
}

export const VideoPage: React.FC<VideoPageProps> = ({
  onEndCall,
}) => {
  const [inCall, setInCall] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'contacts' | 'recent' | 'schedule'>('contacts');

  const participants = [
    { id: 'user-1', name: 'John Investor', role: 'Angel Investor', status: 'available', avatar: '👨‍💼', company: 'TechStart Ventures' },
    { id: 'user-2', name: 'Sarah Chen', role: 'Entrepreneur', status: 'available', avatar: '👩‍💼', company: 'AI Solutions Inc' },
    { id: 'user-3', name: 'Mike Roberts', role: 'Developer', status: 'busy', avatar: '👨‍💻', company: 'DevOps Pro' },
    { id: 'user-4', name: 'Emily Watson', role: 'VC Partner', status: 'available', avatar: '👩‍⚖️', company: 'Future Fund' },
    { id: 'user-5', name: 'David Kim', role: 'CTO', status: 'away', avatar: '👨‍🔧', company: 'TechStars' },
  ];

  const recentCalls = [
    { name: 'John Investor', date: 'Today', time: '10:30 AM', duration: '23 min', type: 'video', status: 'completed' },
    { name: 'Sarah Chen', date: 'Yesterday', time: '2:15 PM', duration: '45 min', type: 'video', status: 'completed' },
    { name: 'Mike Roberts', date: 'Feb 12', time: '11:00 AM', duration: '15 min', type: 'audio', status: 'missed' },
    { name: 'Emily Watson', date: 'Feb 10', time: '3:30 PM', duration: '30 min', type: 'video', status: 'completed' },
  ];

  const scheduledMeetings = [
    { name: 'Series A Pitch', with: 'John Investor', time: 'Tomorrow, 2:00 PM', duration: '60 min' },
    { name: 'Tech Review', with: 'David Kim', time: 'Feb 15, 11:00 AM', duration: '45 min' },
    { name: 'Weekly Sync', with: 'Sarah Chen', time: 'Feb 16, 10:00 AM', duration: '30 min' },
  ];

  const handleStartCall = (participantName: string) => {
    setSelectedParticipant(participantName);
    setInCall(true);
  };

  const handleEndCall = () => {
    setInCall(false);
    setSelectedParticipant(null);
    onEndCall?.();
  };

  const filteredParticipants = participants.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (inCall && selectedParticipant) {
    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
        <VideoCallComponent
          participantName={selectedParticipant}
          onEndCall={handleEndCall}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50/30 p-6">
{/* Hero Section - Modern Gradient */}
<div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950 shadow-2xl">
  <div className="absolute inset-0 bg-grid-white/[0.05] bg-grid-16"></div>
  <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
  <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
  <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
  
  <div className="relative px-8 py-12 md:py-16">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div className="flex items-center gap-5">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
          <div className="relative w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl">
            <VideoIcon size={36} className="text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
            Video Calls
          </h1>
          <div className="flex items-center gap-4 text-indigo-200">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="font-medium">{participants.filter(p => p.status === 'available').length} available</span>
            </span>
            <span className="w-1 h-1 bg-indigo-400/50 rounded-full"></span>
            <span className="flex items-center gap-2">
              <History size={14} className="text-indigo-300" />
              <span className="font-medium">{recentCalls.length} recent calls</span>
            </span>
          </div>
        </div>
      </div>
      
      {/* BUTTONS REMOVED - Now empty div for spacing */}
      <div className="w-[180px]"></div>
    </div>
  </div>
</div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Sidebar - 3 columns */}
        <div className="lg:col-span-3 space-y-6">
          {/* Quick Actions */}
          <Card className="p-5 bg-gradient-to-br from-white to-indigo-50/30 border border-indigo-100/50 shadow-xl">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 hover:bg-indigo-50 rounded-xl transition group">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
                  <UserPlus size={16} className="text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-700">Invite People</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 hover:bg-indigo-50 rounded-xl transition group">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
                  <Share2 size={16} className="text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-emerald-700">Share Link</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 hover:bg-indigo-50 rounded-xl transition group">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
                  <Calendar size={16} className="text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-amber-700">Schedule</span>
              </button>
            </div>
          </Card>

          {/* Upcoming Meetings */}
          <Card className="p-5 bg-gradient-to-br from-white to-purple-50/30 border border-purple-100/50 shadow-xl">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Calendar size={16} className="text-purple-600" />
                Upcoming
              </span>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                {scheduledMeetings.length}
              </span>
            </h3>
            <div className="space-y-3">
              {scheduledMeetings.map((meeting, idx) => (
                <div key={idx} className="p-3 bg-gradient-to-br from-purple-50 to-white rounded-xl border border-purple-100">
                  <p className="font-medium text-slate-900 text-sm">{meeting.name}</p>
                  <p className="text-xs text-slate-600 mt-1">{meeting.with}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-purple-700 bg-purple-100 px-2 py-1 rounded-full">
                      {meeting.time}
                    </span>
                    <button className="text-xs bg-purple-600 text-white px-3 py-1 rounded-lg hover:bg-purple-700 transition">
                      Join
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Main Content - 6 columns */}
        <div className="lg:col-span-6 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search contacts or companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-4 bg-white/80 backdrop-blur border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-lg"
            />
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur p-1 rounded-2xl shadow-lg border border-slate-200">
            {(['contacts', 'recent', 'schedule'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  flex-1 px-4 py-3 rounded-xl text-sm font-medium capitalize transition-all duration-300
                  ${activeTab === tab
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-[1.02]'
                    : 'text-slate-600 hover:bg-slate-100'
                  }
                `}
              >
                {tab === 'contacts' && <Users size={16} className="inline mr-2" />}
                {tab === 'recent' && <History size={16} className="inline mr-2" />}
                {tab === 'schedule' && <Calendar size={16} className="inline mr-2" />}
                {tab}
              </button>
            ))}
          </div>

          {/* Contacts Grid */}
          {activeTab === 'contacts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredParticipants.map((participant) => (
                <div
                  key={participant.id}
                  className="group relative bg-white/90 backdrop-blur rounded-2xl p-5 border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative flex items-start gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center text-2xl border-2 border-white shadow-lg">
                        {participant.avatar}
                      </div>
                      <span className={`
                        absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white
                        ${participant.status === 'available' ? 'bg-emerald-500' : ''}
                        ${participant.status === 'busy' ? 'bg-red-500' : ''}
                        ${participant.status === 'away' ? 'bg-amber-500' : ''}
                      `}></span>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 group-hover:text-indigo-700 transition">
                        {participant.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">{participant.role}</p>
                      <p className="text-xs text-slate-500 mt-1">{participant.company}</p>
                      
                      <div className="flex items-center gap-2 mt-3">
                        <button
                          onClick={() => handleStartCall(participant.name)}
                          disabled={participant.status !== 'available'}
                          className={`
                            flex-1 px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition
                            ${participant.status === 'available'
                              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-md'
                              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }
                          `}
                        >
                          <VideoIcon size={14} />
                          Video
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                          <MessageSquare size={16} className="text-slate-600" />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                          <MoreVertical size={16} className="text-slate-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recent Calls */}
          {activeTab === 'recent' && (
            <div className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-slate-200 shadow-xl">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Calls</h3>
              <div className="space-y-3">
                {recentCalls.map((call, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition group">
                    <div className="flex items-center gap-3">
                      <div className={`
                        w-10 h-10 rounded-xl flex items-center justify-center
                        ${call.type === 'video' ? 'bg-indigo-100' : 'bg-emerald-100'}
                      `}>
                        {call.type === 'video' 
                          ? <VideoIcon size={18} className="text-indigo-700" />
                          : <Phone size={18} className="text-emerald-700" />
                        }
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{call.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-600">{call.date} • {call.time}</span>
                          <span className="text-xs text-slate-400">{call.duration}</span>
                          <span className={`
                            text-xs px-2 py-0.5 rounded-full
                            ${call.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : ''}
                            ${call.status === 'missed' ? 'bg-red-100 text-red-800' : ''}
                          `}>
                            {call.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-indigo-100 rounded-lg transition group">
                      <PhoneCall size={16} className="text-indigo-600 group-hover:scale-110 transition" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - 3 columns */}
        <div className="lg:col-span-3 space-y-6">
          {/* Quick Stats */}
          <Card className="p-5 bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl">
            <h3 className="text-sm font-semibold text-white/90 mb-4 flex items-center gap-2">
              <Clock size={16} />
              This Week
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/80">Total calls</span>
                <span className="text-2xl font-bold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Call time</span>
                <span className="text-2xl font-bold">6.5h</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Participants</span>
                <span className="text-2xl font-bold">8</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/80">Productivity score</span>
                <span className="font-bold">94%</span>
              </div>
            </div>
          </Card>

          {/* Video Call Tips */}
          <Card className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 shadow-xl">
            <h3 className="text-sm font-bold text-amber-900 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
              Pro Tips
            </h3>
            <ul className="space-y-2 text-amber-800">
              <li className="flex items-start gap-2 text-xs">
                <span className="text-amber-600 mt-0.5">•</span>
                Test your camera & mic before calls
              </li>
              <li className="flex items-start gap-2 text-xs">
                <span className="text-amber-600 mt-0.5">•</span>
                Use good lighting for clear video
              </li>
              <li className="flex items-start gap-2 text-xs">
                <span className="text-amber-600 mt-0.5">•</span>
                Mute when not speaking
              </li>
              <li className="flex items-start gap-2 text-xs">
                <span className="text-amber-600 mt-0.5">•</span>
                Share screen for better collaboration
              </li>
            </ul>
            <button className="w-full mt-4 text-xs bg-amber-600 text-white px-3 py-2 rounded-lg hover:bg-amber-700 transition flex items-center justify-center gap-1">
              Learn more
              <ChevronRight size={12} />
            </button>
          </Card>
        </div>
      </div>

      <style>{`
        .bg-grid-white {
          background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='16' height='16' fill='none'/%3E%3Cpath d='M0 0H16V16H0V0Z' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E");
        }
        .bg-grid-16 {
          background-size: 16px 16px;
        }
      `}</style>
    </div>
  );
};