import React from 'react';
import { Calendar, MapPin, Clock, ArrowRight, Video, Users, Bell, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Meeting } from '../../types/calendar';

interface ConfirmedMeetingsCardProps {
  meetings: Meeting[];
  showViewAll?: boolean;
  variant?: 'modern' | 'compact' | 'minimal';
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (date.toDateString() === today.toDateString()) {
    return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return `Tomorrow at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit'
    });
  }
};

const getDuration = (startTime: string, endTime: string): string => {
  const diff = new Date(endTime).getTime() - new Date(startTime).getTime();
  const minutes = Math.round(diff / 60000);
  
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

const isUpcoming = (startTime: string): boolean => {
  return new Date(startTime) > new Date();
};

const getStatusColor = (status: string) => {
  switch(status) {
    case 'scheduled': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'cancelled': return 'bg-rose-100 text-rose-800 border-rose-200';
    default: return 'bg-blue-100 text-blue-800 border-blue-200';
  }
};

const getMeetingTypeIcon = (type: string) => {
  return type === 'video' ? <Video size={16} className="text-indigo-600" /> : <MapPin size={16} className="text-amber-600" />;
};

const getMeetingTypeBadge = (type: string) => {
  return type === 'video' 
    ? <Badge variant="primary" className="bg-indigo-100 text-indigo-800 border-indigo-200">📹 Video Call</Badge>
    : <Badge variant="warning" className="bg-amber-100 text-amber-800 border-amber-200">📍 In Person</Badge>;
};

export const ConfirmedMeetingsCard: React.FC<ConfirmedMeetingsCardProps> = ({ 
  meetings, 
  showViewAll = true,
  variant = 'modern'
}) => {
  const upcomingMeetings = meetings
    .filter(m => m.status === 'scheduled' && isUpcoming(m.startTime))
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
    .slice(0, 3);

  // MODERN VARIANT - Glass morphism design with gradient
  if (variant === 'modern') {
    // ===== UPDATED MOCK DATA WITH NEW TEXT CONTENT =====
    const defaultMeetings: Meeting[] = [
      {
        id: '1',
        title: 'Investment Discussion',  // ← Changed back to original title
        description: 'Initial meeting to discuss Series A funding',  // ← Changed back to original description
        startTime: '2026-02-20T10:00:00',
        endTime: '2026-02-20T11:00:00',
        meetingType: 'video',
        status: 'scheduled',
        participants: 3,
        organizer: 'John Investor',
        company: 'Sequoia Capital'
      },
      {
        id: '2',
        title: 'Startup Pitch',  // ← Changed back to original title
        description: 'Pitch presentation for tech startup',  // ← Changed back to original description
        startTime: '2026-02-21T14:00:00',
        endTime: '2026-02-21T15:00:00',
        meetingType: 'video',
        status: 'scheduled',
        participants: 5,
        organizer: 'Sarah Chen',
        company: 'Angel Network'
      },
      {
        id: '3',
        title: 'Investor Q&A Session',
        description: 'Answering questions from angel investors about traction',
        startTime: '2026-02-22T16:00:00',
        endTime: '2026-02-22T17:00:00',
        meetingType: 'video',
        status: 'scheduled',
        participants: 5,
        organizer: 'Michael Roberts',
        company: 'Angel Network'
      },
      {
        id: '4',
        title: 'Co-founder Strategy Meeting',
        description: 'Discussing product roadmap and hiring plan',
        startTime: '2026-02-23T09:00:00',
        endTime: '2026-02-23T10:30:00',
        meetingType: 'in-person',
        status: 'scheduled',
        participants: 2,
        organizer: 'You',
        company: 'Internal',
        location: 'Startup Hub SF'
      },
      {
        id: '5',
        title: 'Demo Day Preparation',
        description: 'Final rehearsal with mentors before the big event',
        startTime: '2026-02-24T13:00:00',
        endTime: '2026-02-24T15:00:00',
        meetingType: 'video',
        status: 'scheduled',
        participants: 6,
        organizer: 'Startup Accelerator',
        company: 'Y Combinator'
      },
      {
        id: '6',
        title: 'Term Sheet Review',
        description: 'Going through investment terms with legal counsel',
        startTime: '2026-02-25T11:00:00',
        endTime: '2026-02-25T12:00:00',
        meetingType: 'video',
        status: 'scheduled',
        participants: 3,
        organizer: 'Legal Team',
        company: 'Startup Lawyers'
      }
    ];

    // Use provided meetings or fallback to defaultMeetings
    const displayMeetings = meetings.length > 0 ? meetings : defaultMeetings;
    const upcomingFiltered = displayMeetings
      .filter(m => m.status === 'scheduled' && isUpcoming(m.startTime))
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
      .slice(0, 3);

    return (
      <div className="bg-gradient-to-br from-white via-white to-indigo-50/30 rounded-2xl shadow-xl border border-indigo-100/50 overflow-hidden backdrop-blur-sm">
        {/* Header with decorative gradient */}
        <div className="relative px-6 pt-6 pb-4 border-b border-indigo-100/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="flex items-center justify-between relative">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur-md opacity-70"></div>
                <div className="relative w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg flex items-center justify-center">
                  <Calendar size={22} className="text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Confirmed Meetings
                </h2>
                <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                  <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full"></span>
                  {upcomingFiltered.length} upcoming meeting{upcomingFiltered.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            {showViewAll && (
              <Link 
                to="/calendar" 
                className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-indigo-200 rounded-xl hover:bg-indigo-50 transition-all duration-300 shadow-sm hover:shadow"
              >
                <span className="text-sm font-medium text-indigo-700">View Calendar</span>
                <ArrowRight size={16} className="text-indigo-600 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            )}
          </div>
        </div>

        {/* Meetings List */}
        <div className="p-6">
          {upcomingFiltered.length > 0 ? (
            <div className="space-y-4">
              {upcomingFiltered.map((meeting, index) => (
                <div
                  key={meeting.id}
                  className="group relative bg-white rounded-xl p-5 border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 animate-slideIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    {/* Left section - Main meeting info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        {/* Meeting type icon with gradient background */}
                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center shadow-sm
                          ${meeting.meetingType === 'video' 
                            ? 'bg-gradient-to-br from-indigo-100 to-indigo-50' 
                            : 'bg-gradient-to-br from-amber-100 to-amber-50'}`}
                        >
                          {meeting.meetingType === 'video' 
                            ? <Video size={20} className="text-indigo-700" /> 
                            : <MapPin size={20} className="text-amber-700" />}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">
                              {meeting.title}
                            </h3>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(meeting.status)}`}>
                              {meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
                            </span>
                          </div>
                          
                          {meeting.description && (
                            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{meeting.description}</p>
                          )}
                          
                          {/* Meeting details grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2">
                            <div className="flex items-center gap-2 text-sm bg-gray-50 px-3 py-2 rounded-lg">
                              <Calendar size={14} className="text-indigo-600 flex-shrink-0" />
                              <span className="text-gray-700 truncate">{formatDate(meeting.startTime)}</span>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm bg-gray-50 px-3 py-2 rounded-lg">
                              <Clock size={14} className="text-purple-600 flex-shrink-0" />
                              <span className="text-gray-700">{getDuration(meeting.startTime, meeting.endTime)}</span>
                            </div>

                            <div className="flex items-center gap-2 text-sm bg-gray-50 px-3 py-2 rounded-lg">
                              {getMeetingTypeIcon(meeting.meetingType)}
                              <span className="text-gray-700 capitalize">{meeting.meetingType}</span>
                            </div>
                          </div>
                          
                          {/* Additional meeting info - Company/Participants */}
                          {(meeting.company || meeting.participants) && (
                            <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                              {meeting.company && (
                                <span className="flex items-center gap-1">
                                  <Users size={12} />
                                  {meeting.company}
                                </span>
                              )}
                              {meeting.participants && (
                                <span className="flex items-center gap-1">
                                  <Users size={12} />
                                  {meeting.participants} participants
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right section - Action button */}
                    {meeting.meetingType === 'video' && (
                      <div className="flex-shrink-0 lg:ml-4 self-center">
                        <Link to="/video">
                          <Button
                            size="md"
                            className="relative group/btn bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 px-6"
                          >
                            <span className="flex items-center gap-2">
                              <Video size={16} />
                              Join Call
                              <span className="absolute inset-0 rounded-lg bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
                            </span>
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-6">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full blur-xl opacity-30"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Calendar size={32} className="text-indigo-600" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No meetings scheduled</h3>
              <p className="text-gray-500 mb-6 max-w-sm mx-auto">Schedule your first meeting to get started</p>
              <Link to="/calendar">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 shadow-lg px-8"
                >
                  <Calendar size={18} className="mr-2" />
                  Schedule Meeting
                </Button>
              </Link>
            </div>
          )}

          {/* Footer with quick stats */}
          {upcomingFiltered.length > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[...Array(Math.min(upcomingFiltered.length, 3))].map((_, i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full border-2 border-white flex items-center justify-center">
                      <Users size={14} className="text-white" />
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{upcomingFiltered.length}</span> meeting{upcomingFiltered.length !== 1 ? 's' : ''} scheduled
                </span>
              </div>
              
              {showViewAll && (
                <Link
                  to="/calendar"
                  className="text-sm font-medium text-indigo-700 hover:text-indigo-800 flex items-center gap-1 transition-colors"
                >
                  <span>View all meetings</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          )}
        </div>

        <style>{`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-slideIn {
            animation: slideIn 0.5s ease-out forwards;
          }
        `}</style>
      </div>
    );
  }

  // COMPACT VARIANT - Clean and minimal for sidebars
  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Calendar size={16} className="text-indigo-700" />
              </div>
              <h3 className="font-semibold text-gray-900">Upcoming</h3>
            </div>
            {showViewAll && (
              <Link to="/calendar" className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5">
                View <ArrowRight size={12} />
              </Link>
            )}
          </div>
        </div>
        
        <div className="p-5">
          {upcomingMeetings.length > 0 ? (
            <div className="space-y-3">
              {upcomingMeetings.slice(0, 2).map((meeting) => (
                <div key={meeting.id} className="flex items-start justify-between group">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-2 h-2 rounded-full ${meeting.meetingType === 'video' ? 'bg-indigo-500' : 'bg-amber-500'}`}></div>
                      <h4 className="font-medium text-gray-900 text-sm group-hover:text-indigo-700 transition">
                        {meeting.title}
                      </h4>
                    </div>
                    <p className="text-xs text-gray-600 flex items-center gap-2">
                      <Calendar size={11} className="text-gray-500" />
                      {formatDate(meeting.startTime)}
                      <span className="text-gray-400">•</span>
                      <Clock size={11} className="text-gray-500" />
                      {getDuration(meeting.startTime, meeting.endTime)}
                    </p>
                  </div>
                  {meeting.meetingType === 'video' && (
                    <Link to="/video" className="ml-3">
                      <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5">
                        Join
                      </Button>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Calendar size={24} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">No meetings</p>
              <Link to="/calendar" className="text-xs text-indigo-600 hover:text-indigo-700 mt-2 inline-block">
                Schedule now
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  // MINIMAL VARIANT - Original but refreshed
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <CheckCircle size={20} className="text-emerald-600" />
            <h2 className="text-lg font-semibold text-gray-900">Confirmed Meetings</h2>
            {upcomingMeetings.length > 0 && (
              <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                {upcomingMeetings.length} upcoming
              </span>
            )}
          </div>
          {showViewAll && (
            <Link to="/calendar" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
      
      <div className="p-6">
        {upcomingMeetings.length > 0 ? (
          <div className="space-y-4">
            {upcomingMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all duration-200"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                    {getMeetingTypeBadge(meeting.meetingType)}
                  </div>
                  
                  {meeting.description && (
                    <p className="text-sm text-gray-600 mb-3">{meeting.description}</p>
                  )}
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-indigo-600" />
                      <span>{formatDate(meeting.startTime)}</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-purple-600" />
                      <span>{getDuration(meeting.startTime, meeting.endTime)}</span>
                    </div>
                  </div>
                </div>

                {meeting.meetingType === 'video' && (
                  <Link to="/video" className="ml-4">
                    <Button
                      size="sm"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap shadow-md hover:shadow-lg transition-all"
                    >
                      <Video size={14} className="mr-1.5" />
                      Join Call
                    </Button>
                  </Link>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <div className="relative inline-block">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={28} className="text-indigo-600" />
              </div>
            </div>
            <p className="text-gray-900 font-medium mb-1">No confirmed meetings</p>
            <p className="text-sm text-gray-500 mb-4">Schedule a meeting to get started</p>
            <Link to="/calendar">
              <Button size="sm" variant="outline" className="border-indigo-300 text-indigo-700 hover:bg-indigo-50">
                <Calendar size={14} className="mr-1.5" />
                Open Calendar
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfirmedMeetingsCard;