import { create } from 'zustand';
import { mockLeaves, mockTeamMembers, mockAnnouncements } from '../data/mockData';
import type { User, LeaveRequest, Announcement } from '../data/mockData';

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  leaves: LeaveRequest[];
  addLeaveRequest: (leave: Omit<LeaveRequest, 'id' | 'status'>) => void;
  
  teamMembers: User[];
  announcements: Announcement[];
}

export const useAppStore = create<AppState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),
  
  leaves: mockLeaves,
  addLeaveRequest: (leave) => set((state) => ({
    leaves: [
      {
        ...leave,
        id: `l${Date.now()}`,
        status: 'Pending',
      },
      ...state.leaves,
    ],
  })),

  teamMembers: mockTeamMembers,
  announcements: mockAnnouncements,
}));
