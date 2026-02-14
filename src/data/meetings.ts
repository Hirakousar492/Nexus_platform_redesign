import { AvailabilitySlot, MeetingRequest, Meeting } from '../types/calendar';

export const mockAvailabilitySlots: AvailabilitySlot[] = [
  {
    id: 'avail-1',
    userId: 'user-1',
    dayOfWeek: 1, // Monday
    startTime: '09:00',
    endTime: '17:00',
    timezone: 'UTC',
  },
  {
    id: 'avail-2',
    userId: 'user-1',
    dayOfWeek: 3, // Wednesday
    startTime: '10:00',
    endTime: '16:00',
    timezone: 'UTC',
  },
  {
    id: 'avail-3',
    userId: 'user-2',
    dayOfWeek: 2, // Tuesday
    startTime: '14:00',
    endTime: '18:00',
    timezone: 'UTC',
  },
  {
    id: 'avail-4',
    userId: 'user-1',
    dayOfWeek: 5, // Friday
    startTime: '11:00',
    endTime: '15:00',
    timezone: 'UTC',
  },
];

export const mockMeetingRequests: MeetingRequest[] = [
  {
    id: 'req-1',
    initiatorId: 'user-2',
    recipientId: 'user-1',
    proposedTime: new Date(Date.now() + 86400000).toISOString(),
    duration: 30,
    reason: 'Interested in investing in your AI startup',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'req-2',
    initiatorId: 'user-1',
    recipientId: 'user-3',
    proposedTime: new Date(Date.now() + 172800000).toISOString(),
    duration: 45,
    reason: 'Demo day preparation and pitch feedback',
    status: 'accepted',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    respondedAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'req-3',
    initiatorId: 'user-4',
    recipientId: 'user-1',
    proposedTime: new Date(Date.now() + 259200000).toISOString(),
    duration: 60,
    reason: 'Series A term sheet discussion',
    status: 'pending',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

export const mockMeetings: Meeting[] = [
  {
    id: 'meet-1',
    participantIds: ['user-1', 'user-2'],
    title: 'Investment Discussion',
    description: 'Initial meeting to discuss Series A funding with Sequoia Capital',
    startTime: '2026-02-20T10:00:00',
    endTime: '2026-02-20T11:00:00',
    meetingType: 'video',
    status: 'scheduled',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'meet-2',
    participantIds: ['user-1', 'user-3'],
    title: 'Startup Pitch',
    description: 'Pitch presentation for AI SaaS platform to angel investors',
    startTime: '2026-02-21T14:00:00',
    endTime: '2026-02-21T15:00:00',
    meetingType: 'video',
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'meet-3',
    participantIds: ['user-1', 'user-4'],
    title: 'Due Diligence Call',
    description: 'Technical deep dive into architecture and scalability',
    startTime: '2026-02-22T16:00:00',
    endTime: '2026-02-22T17:30:00',
    meetingType: 'video',
    status: 'scheduled',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'meet-4',
    participantIds: ['user-1', 'user-5'],
    title: 'Co-founder Strategy Sync',
    description: 'Quarterly planning and OKR review',
    startTime: '2026-02-23T09:00:00',
    endTime: '2026-02-23T10:30:00',
    meetingType: 'in-person',
    status: 'scheduled',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    location: 'Startup Hub SF',
  },
  {
    id: 'meet-5',
    participantIds: ['user-1', 'user-6'],
    title: 'Investor Q&A Session',
    description: 'Answering questions from angel investors about traction',
    startTime: '2026-02-24T11:00:00',
    endTime: '2026-02-24T12:00:00',
    meetingType: 'video',
    status: 'scheduled',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
  },
];