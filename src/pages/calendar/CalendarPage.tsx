import React, { useState, useRef } from 'react';
import { CalendarComponent } from '../../components/calendar/CalendarComponent';
import { AvailabilityManager } from '../../components/calendar/AvailabilityManager';
import { MeetingRequestCard } from '../../components/calendar/MeetingRequestCard';
import { mockMeetings, mockAvailabilitySlots, mockMeetingRequests } from '../../data/meetings';
import { Meeting, AvailabilitySlot, MeetingRequest } from '../../types/calendar';
import { Card } from '../../components/ui/Card';
import { 
  Calendar, 
  Clock, 
  Users, 
  Video, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Filter,
  Bell,
  CheckCircle,
  AlertCircle,
  X,
  ArrowRight,
  Clock3,
  CalendarDays,
  CalendarCheck,
  CalendarClock
} from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const [meetings] = useState<Meeting[]>(mockMeetings);
  const [availabilitySlots, setAvailabilitySlots] = useState<AvailabilitySlot[]>(
    mockAvailabilitySlots
  );
  const [meetingRequests, setMeetingRequests] = useState<MeetingRequest[]>(
    mockMeetingRequests
  );
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  
  // Refs to track state and prevent loops
  const isUpdatingFromCalendar = useRef(false);
  const lastViewChange = useRef(Date.now());
  const lastDateChange = useRef(Date.now());

  const handleAddAvailability = (slot: Omit<AvailabilitySlot, 'id'>) => {
    const newSlot: AvailabilitySlot = {
      ...slot,
      id: `avail-${Date.now()}`,
      userId: 'current-user',
    };
    setAvailabilitySlots([...availabilitySlots, newSlot]);
  };

  const handleDeleteAvailability = (slotId: string) => {
    setAvailabilitySlots(availabilitySlots.filter((s) => s.id !== slotId));
  };

  const handleAcceptRequest = (requestId: string) => {
    setMeetingRequests(
      meetingRequests.map((req) =>
        req.id === requestId
          ? { ...req, status: 'accepted' as const, respondedAt: new Date().toISOString() }
          : req
      )
    );
  };

  const handleDeclineRequest = (requestId: string) => {
    setMeetingRequests(
      meetingRequests.map((req) =>
        req.id === requestId
          ? { ...req, status: 'declined' as const, respondedAt: new Date().toISOString() }
          : req
      )
    );
  };

  const handleDateChange = (date: Date) => {
    const now = Date.now();
    if (now - lastDateChange.current < 100) return;
    lastDateChange.current = now;
    
    isUpdatingFromCalendar.current = true;
    setCurrentDate(date);
    setTimeout(() => {
      isUpdatingFromCalendar.current = false;
    }, 50);
  };

  const handleViewChange = (view: 'month' | 'week' | 'day') => {
    const now = Date.now();
    if (now - lastViewChange.current < 100) return;
    lastViewChange.current = now;
    setViewMode(view);
  };

  const handlePrevClick = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') newDate.setMonth(newDate.getMonth() - 1);
    else if (viewMode === 'week') newDate.setDate(newDate.getDate() - 7);
    else newDate.setDate(newDate.getDate() - 1);
    setCurrentDate(newDate);
  };

  const handleNextClick = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') newDate.setMonth(newDate.getMonth() + 1);
    else if (viewMode === 'week') newDate.setDate(newDate.getDate() + 7);
    else newDate.setDate(newDate.getDate() + 1);
    setCurrentDate(newDate);
  };

  const handleTodayClick = () => {
    setCurrentDate(new Date());
  };

  const pendingRequests = meetingRequests.filter((r) => r.status === 'pending');
  const upcomingMeetings = meetings
    .filter((m) => m.status === 'scheduled')
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  const formatDate = (dateString: string) => {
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

  const getDuration = (start: string, end: string) => {
    const diff = new Date(end).getTime() - new Date(start).getTime();
    const minutes = Math.round(diff / 60000);
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const getMeetingTypeIcon = (type: string) => {
    return type === 'video' 
      ? <Video size={16} className="text-indigo-600" />
      : <MapPin size={16} className="text-amber-600" />;
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'scheduled':
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-medium flex items-center gap-1">
          <CheckCircle size={12} />
          Confirmed
        </span>;
      case 'pending':
        return <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium flex items-center gap-1">
          <AlertCircle size={12} />
          Pending
        </span>;
      case 'completed':
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
          Completed
        </span>;
      default:
        return <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
          {status}
        </span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50/30 p-6">
      {/* Hero Section - Premium Gradient */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-950 shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/[0.03] bg-grid-16"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
                <div className="relative w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl">
                  <CalendarDays size={36} className="text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                  Meeting Calendar
                </h1>
                <div className="flex items-center gap-4 text-indigo-200">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="font-medium">{upcomingMeetings.length} upcoming meetings</span>
                  </span>
                  <span className="w-1 h-1 bg-indigo-400/50 rounded-full"></span>
                  <span className="flex items-center gap-2">
                    <Bell size={14} className="text-indigo-300" />
                    <span className="font-medium">{pendingRequests.length} pending requests</span>
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 bg-white/10 backdrop-blur-xl border border-white/30 text-white rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center gap-2 font-medium group">
                <Filter size={18} className="group-hover:scale-110 transition-transform" />
                Filter
              </button>
              <button className="px-6 py-2.5 bg-white text-indigo-950 rounded-xl hover:bg-indigo-50 transition-all duration-300 flex items-center gap-2 font-semibold shadow-2xl hover:shadow-indigo-500/20 group">
                <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                New Meeting
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Controls - Glassmorphism Style */}
      <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-5 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={handleTodayClick}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/30 text-sm font-medium flex items-center gap-2"
            >
              <CalendarCheck size={16} />
              Today
            </button>
            <div className="flex items-center gap-1 bg-slate-100/80 backdrop-blur rounded-xl p-1 border border-slate-200/50">
              <button
                onClick={handlePrevClick}
                className="p-2 hover:bg-white rounded-lg transition-all duration-300 hover:shadow-md"
              >
                <ChevronLeft size={18} className="text-slate-700" />
              </button>
              <span className="px-4 py-1.5 font-semibold text-slate-900 min-w-[180px] text-center bg-white/50 rounded-lg">
                {currentDate.toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric',
                  ...(viewMode !== 'month' && { day: 'numeric' })
                })}
              </span>
              <button
                onClick={handleNextClick}
                className="p-2 hover:bg-white rounded-lg transition-all duration-300 hover:shadow-md"
              >
                <ChevronRight size={18} className="text-slate-700" />
              </button>
            </div>
          </div>

          {/* View Toggle Buttons - Modern Design */}
          <div className="flex items-center gap-2 bg-slate-100/80 backdrop-blur rounded-xl p-1 border border-slate-200/50">
            {(['month', 'week', 'day'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => handleViewChange(mode)}
                className={`
                  px-5 py-2 rounded-xl text-sm font-medium capitalize transition-all duration-300 flex items-center gap-2
                  ${viewMode === mode
                    ? 'bg-white text-indigo-700 shadow-lg scale-105'
                    : 'text-slate-600 hover:bg-white/50 hover:text-indigo-600'
                  }
                `}
              >
                {mode === 'month' && <Calendar size={14} />}
                {mode === 'week' && <CalendarDays size={14} />}
                {mode === 'day' && <CalendarClock size={14} />}
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Calendar - Full Width */}
      <div className="grid grid-cols-1 gap-6">
        {/* Calendar takes full width */}
        <div className="col-span-1">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-white/60 p-5 h-full hover:shadow-2xl transition-shadow duration-300">
            <CalendarComponent
              meetings={meetings}
              onMeetingClick={setSelectedMeeting}
              view={viewMode}
              date={currentDate}
              onDateChange={handleDateChange}
              hideControls={true}
            />
          </div>
        </div>

        {/* Cards Section - Horizontal Row Below Calendar */}
        <div className="col-span-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Meeting Requests Card - Left Side */}
            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-white/60 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative bg-gradient-to-br from-amber-500 to-orange-600 px-5 py-4">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center justify-between relative">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
                      <Bell size={18} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Meeting Requests</h2>
                      <p className="text-xs text-amber-100 flex items-center gap-1">
                        <span className="inline-block w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                        {pendingRequests.length} pending
                      </p>
                    </div>
                  </div>
                  {pendingRequests.length > 0 && (
                    <span className="px-2.5 py-1.5 bg-white/20 backdrop-blur-lg text-white rounded-full text-xs font-medium border border-white/30">
                      {pendingRequests.length} new
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-4">
                {pendingRequests.length === 0 ? (
                  <div className="text-center py-6">
                    <div className="w-14 h-14 mx-auto bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mb-3">
                      <CheckCircle size={24} className="text-amber-600" />
                    </div>
                    <p className="text-sm font-semibold text-slate-900 mb-1">All caught up! ✨</p>
                    <p className="text-xs text-slate-500">No pending meeting requests</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
                    {pendingRequests.slice(0, 2).map((request) => (
                      <MeetingRequestCard
                        key={request.id}
                        request={request}
                        initiatorName="John Investor"
                        onAccept={handleAcceptRequest}
                        onDecline={handleDeclineRequest}
                      />
                    ))}
                    {pendingRequests.length > 2 && (
                      <button className="w-full text-xs text-indigo-600 hover:text-indigo-700 font-medium py-2 hover:bg-indigo-50 rounded-lg transition-colors">
                        + {pendingRequests.length - 2} more request{pendingRequests.length - 2 !== 1 ? 's' : ''}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Availability Manager Card - Right Side */}
            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-white/60 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative bg-gradient-to-br from-indigo-600 to-purple-600 px-5 py-4">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center gap-3 relative">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
                    <Clock size={18} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">Availability</h2>
                    <p className="text-xs text-indigo-100 flex items-center gap-1">
                      <span className="inline-block w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                      {availabilitySlots.length} active slots
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <AvailabilityManager
                  slots={availabilitySlots.slice(0, 3)}
                  onAdd={handleAddAvailability}
                  onDelete={handleDeleteAvailability}
                  editable={true}
                  compact={true}
                />
                {availabilitySlots.length > 3 && (
                  <button className="w-full mt-3 text-xs text-indigo-600 hover:text-indigo-700 font-medium py-2 hover:bg-indigo-50 rounded-lg transition-colors border-t border-slate-100 pt-3">
                    View all {availabilitySlots.length} slots
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Meetings - Full Width Section */}
        <div className="col-span-1">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-white/60 p-6 mt-4 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-xl blur-md opacity-60"></div>
                  <div className="relative w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center border border-white/50">
                    <CalendarClock size={22} className="text-indigo-700" />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Upcoming Meetings</h2>
                  <p className="text-sm text-slate-500 flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    You have {upcomingMeetings.length} scheduled meeting{upcomingMeetings.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <button className="text-indigo-700 hover:text-indigo-800 font-medium text-sm flex items-center gap-2 px-4 py-2 bg-indigo-50/80 rounded-xl hover:bg-indigo-100 transition-all duration-300 border border-indigo-200/50 group">
                View all
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {upcomingMeetings.length === 0 ? (
              <div className="text-center py-16">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full blur-2xl opacity-30"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-white shadow-xl">
                    <Calendar size={36} className="text-indigo-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No upcoming meetings</h3>
                <p className="text-slate-500 mb-8 max-w-sm mx-auto">Schedule your first meeting to connect with investors and entrepreneurs</p>
                <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/30 font-medium flex items-center gap-2 mx-auto group">
                  <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                  Schedule Meeting
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {upcomingMeetings.slice(0, 3).map((meeting, index) => (
                  <div
                    key={meeting.id}
                    onClick={() => setSelectedMeeting(meeting)}
                    className="group relative bg-gradient-to-br from-white to-slate-50/80 rounded-xl p-5 border border-slate-200/80 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 cursor-pointer animate-fadeIn"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Hover Gradient Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-purple-600/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`
                          w-12 h-12 rounded-xl flex items-center justify-center shadow-md
                          ${meeting.meetingType === 'video'
                            ? 'bg-gradient-to-br from-indigo-100 to-indigo-50 border border-indigo-200'
                            : 'bg-gradient-to-br from-amber-100 to-amber-50 border border-amber-200'
                          }
                        `}>
                          {meeting.meetingType === 'video'
                            ? <Video size={22} className="text-indigo-700" />
                            : <MapPin size={22} className="text-amber-700" />
                          }
                        </div>
                        {getStatusBadge(meeting.status)}
                      </div>

                      <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors line-clamp-1">
                        {meeting.title}
                      </h3>
                      
                      <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                        {meeting.description}
                      </p>

                      <div className="space-y-2.5 text-sm">
                        <div className="flex items-center gap-2.5 text-slate-700 bg-slate-50/80 p-2 rounded-lg">
                          <Clock size={14} className="text-indigo-600 flex-shrink-0" />
                          <span className="text-xs font-medium">{formatDate(meeting.startTime)}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-slate-700">
                          <span className="text-xs px-2.5 py-1.5 bg-slate-100 rounded-full font-medium">
                            {getDuration(meeting.startTime, meeting.endTime)}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Users size={12} />
                            {meeting.participants || 2} participants
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selected Meeting Details Modal - Premium Design */}
      {selectedMeeting && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all duration-300 scale-100 hover:scale-[1.02]">
            {/* Modal Header with Premium Gradient */}
            <div className="relative bg-gradient-to-br from-indigo-700 via-indigo-800 to-purple-900 px-6 py-6">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
              
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center border-2 border-white/30 shadow-xl">
                    <Calendar size={28} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">{selectedMeeting.title}</h2>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-white/20 backdrop-blur rounded-full text-xs text-white border border-white/30">
                        ID: {selectedMeeting.id.slice(0, 8)}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMeeting(null)}
                  className="w-8 h-8 bg-white/20 backdrop-blur-xl rounded-lg flex items-center justify-center hover:bg-white/30 transition-all duration-300 border border-white/30 group"
                >
                  <X size={16} className="text-white group-hover:rotate-90 transition-transform" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 bg-gradient-to-br from-white to-slate-50">
              {selectedMeeting.description && (
                <div className="mb-6 p-4 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200/80">
                  <p className="text-slate-700 text-sm leading-relaxed">{selectedMeeting.description}</p>
                </div>
              )}

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3 p-3 bg-gradient-to-br from-white to-slate-50 rounded-xl border border-slate-200/80">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={16} className="text-indigo-700" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-1">Date & Time</p>
                    <p className="font-medium text-slate-900">
                      {formatDate(selectedMeeting.startTime)}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                      <Clock size={12} />
                      Duration: {getDuration(selectedMeeting.startTime, selectedMeeting.endTime)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-gradient-to-br from-white to-slate-50 rounded-xl border border-slate-200/80">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users size={16} className="text-purple-700" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-1">Meeting Type</p>
                    <div className="flex items-center gap-2">
                      <span className={`
                        px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border
                        ${selectedMeeting.meetingType === 'video'
                          ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
                          : 'bg-amber-100 text-amber-800 border-amber-200'
                        }
                      `}>
                        {getMeetingTypeIcon(selectedMeeting.meetingType)}
                        {selectedMeeting.meetingType === 'video' ? 'Video Call' : 'In-Person'}
                      </span>
                      {getStatusBadge(selectedMeeting.status)}
                    </div>
                  </div>
                </div>

                {selectedMeeting.location && (
                  <div className="flex items-start gap-3 p-3 bg-gradient-to-br from-white to-slate-50 rounded-xl border border-slate-200/80">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-amber-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 mb-1">Location</p>
                      <p className="font-medium text-slate-900">{selectedMeeting.location}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                {selectedMeeting.meetingType === 'video' && selectedMeeting.status === 'scheduled' && (
                  <button className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/30 font-medium flex items-center justify-center gap-2 group">
                    <Video size={18} className="group-hover:scale-110 transition-transform" />
                    Join Call
                  </button>
                )}
                <button
                  onClick={() => setSelectedMeeting(null)}
                  className={`flex-1 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                    selectedMeeting.meetingType === 'video' && selectedMeeting.status === 'scheduled'
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-indigo-500/30'
                  }`}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .bg-grid-white {
          background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='16' height='16' fill='none'/%3E%3Cpath d='M0 0H16V16H0V0Z' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E");
        }
        .bg-grid-16 {
          background-size: 16px 16px;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};