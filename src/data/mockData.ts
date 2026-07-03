export type User = {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatarUrl: string;
  status: 'online' | 'offline' | 'in-meeting' | 'on-leave';
};

export type LeaveRequest = {
  id: string;
  startDate: string;
  endDate: string;
  type: 'Sick' | 'Vacation' | 'Personal' | 'Maternity' | 'Other';
  status: 'Pending' | 'Approved' | 'Rejected';
  reason: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
};

export const currentUser: User = {
  id: 'u1',
  name: 'Samay',
  role: 'Frontend Developer',
  department: 'Engineering',
  email: 'samay@company.com',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Samay',
  status: 'online',
};

export const mockTeamMembers: User[] = [
  currentUser,
  {
    id: 'u2',
    name: 'Sarah Connor',
    role: 'Product Manager',
    department: 'Product',
    email: 'sarah@company.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    status: 'in-meeting',
  },
  {
    id: 'u3',
    name: 'John Doe',
    role: 'Backend Engineer',
    department: 'Engineering',
    email: 'john@company.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    status: 'offline',
  },
  {
    id: 'u4',
    name: 'Alice Wonderland',
    role: 'UI/UX Designer',
    department: 'Design',
    email: 'alice@company.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    status: 'online',
  },
  {
    id: 'u5',
    name: 'Bob Builder',
    role: 'DevOps Engineer',
    department: 'Engineering',
    email: 'bob@company.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    status: 'on-leave',
  },
];

export const mockLeaves: LeaveRequest[] = [
  {
    id: 'l1',
    startDate: '2023-11-20',
    endDate: '2023-11-25',
    type: 'Vacation',
    status: 'Approved',
    reason: 'Family trip to Hawaii',
  },
  {
    id: 'l2',
    startDate: '2023-12-10',
    endDate: '2023-12-11',
    type: 'Sick',
    status: 'Pending',
    reason: 'Feeling under the weather',
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: 'a1',
    title: 'Q4 Townhall Meeting',
    content: 'Join us for the Q4 Townhall where we will discuss our yearly performance, upcoming goals for Q1, and celebrate our top performers. Please make sure to bring your questions for the Q&A session at the end. Lunch will be provided in the main cafeteria.',
    date: '2023-12-05T10:00:00Z',
    author: 'CEO Office',
  },
  {
    id: 'a2',
    title: 'New Health Benefits Provider',
    content: 'We are transitioning to a new health benefits provider starting next month. The new plan offers better coverage for dental and vision, as well as an improved wellness program. An email with enrollment instructions will follow shortly. Please review your current coverage.',
    date: '2023-11-28T09:30:00Z',
    author: 'HR Department',
  },
  {
    id: 'a3',
    title: 'Office Holiday Party',
    content: 'Get ready for our annual holiday party! This year we are hosting it at the Grand Hotel downtown. There will be music, dancing, and a secret santa exchange. Please RSVP by Friday so we can finalize the catering numbers. Dress code is festive casual.',
    date: '2023-11-20T14:15:00Z',
    author: 'Event Committee',
  },
];

export const mockAttendanceStats = [
  { name: 'Mon', hours: 8, avg: 7.5 },
  { name: 'Tue', hours: 8.5, avg: 7.8 },
  { name: 'Wed', hours: 7.5, avg: 7.6 },
  { name: 'Thu', hours: 9, avg: 8.1 },
  { name: 'Fri', hours: 8, avg: 7.9 },
];
