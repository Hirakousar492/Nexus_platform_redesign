import React, { useRef, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Meeting } from '../../types/calendar';

interface CalendarComponentProps {
  meetings: Meeting[];
  onDateSelect?: (date: Date) => void;
  onMeetingClick?: (meeting: Meeting) => void;
  view?: 'month' | 'week' | 'day';
  date?: Date;
  onDateChange?: (date: Date) => void;
  hideControls?: boolean;
}

export const CalendarComponent: React.FC<CalendarComponentProps> = ({
  meetings,
  onDateSelect,
  onMeetingClick,
  view = 'month',
  date,
  onDateChange,
  hideControls = false,
}) => {
  const calendarRef = useRef<any>(null);
  const isInitialMount = useRef(true);
  const prevViewRef = useRef(view);
  const prevDateRef = useRef(date);

  // Update view and date when props change - with prevention of multiple updates
  useEffect(() => {
    // Skip on initial mount
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      
      // Only change view if it actually changed
      if (prevViewRef.current !== view) {
        switch(view) {
          case 'week':
            calendarApi.changeView('timeGridWeek');
            break;
          case 'day':
            calendarApi.changeView('timeGridDay');
            break;
          default:
            calendarApi.changeView('dayGridMonth');
        }
        prevViewRef.current = view;
      }
      
      // Only change date if it actually changed
      if (date && prevDateRef.current) {
        if (date.toDateString() !== prevDateRef.current.toDateString()) {
          calendarApi.gotoDate(date);
          prevDateRef.current = date;
        }
      }
    }
  }, [view, date]);

  const events = meetings.map((meeting) => ({
    id: meeting.id,
    title: meeting.title,
    start: meeting.startTime,
    end: meeting.endTime,
    backgroundColor: meeting.status === 'completed' ? '#10B981' : '#3B82F6',
    borderColor: meeting.status === 'completed' ? '#059669' : '#2563EB',
    extendedProps: {
      meeting,
    },
  }));

  const handleDateSelect = (selectInfo: { startStr: string }) => {
    if (onDateSelect) {
      onDateSelect(new Date(selectInfo.startStr));
    }
  };

  const handleEventClick = (clickInfo: { event: { extendedProps: { meeting: Meeting } } }) => {
    if (onMeetingClick) {
      onMeetingClick(clickInfo.event.extendedProps.meeting);
    }
  };

  const handleDatesSet = (dateInfo: { start: Date; end: Date; startStr: string; endStr: string }) => {
    if (onDateChange && dateInfo.start) {
      const newDate = dateInfo.start;
      // Prevent infinite loop by checking if date actually changed
      if (!prevDateRef.current || newDate.toDateString() !== prevDateRef.current.toDateString()) {
        prevDateRef.current = newDate;
        onDateChange(newDate);
      }
    }
  };

  // Get initial view based on view prop
  const getInitialView = () => {
    switch(view) {
      case 'week': return 'timeGridWeek';
      case 'day': return 'timeGridDay';
      default: return 'dayGridMonth';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView={getInitialView()}
        headerToolbar={hideControls ? false : {
          left: 'prev,next today',
          center: 'title',
          right: '',
        }}
        events={events}
        eventClick={handleEventClick}
        select={handleDateSelect}
        selectable={true}
        height="auto"
        contentHeight="auto"
        eventClassNames="cursor-pointer hover:opacity-80 transition"
        datesSet={handleDatesSet}
        initialDate={date || new Date()}
      />
    </div>
  );
};