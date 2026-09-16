import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  UserProfile, HydrationLog, Workout, Subject, StudySession, 
  Task, Habit, SleepLog, JournalEntry, TimelineActivity, 
  Reminder, DailyInsight, Challenge, Badge, ViewTab
} from '../types';
import { 
  initialProfile, initialHydrationLogs, initialHabits, 
  initialTasks, initialSubjects, initialStudySessions, 
  initialWorkouts, initialSleepLogs, initialJournalEntries, 
  initialTimelineActivities, initialReminders, dailyInsightsList, 
  initialChallenges, initialBadges 
} from '../data/seedData';
import { sendLocalNotification } from '../utils/notifications';

interface AppContextType {
  profile: UserProfile;
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  hydrationLogs: HydrationLog[];
  habits: Habit[];
  tasks: Task[];
  subjects: Subject[];
  studySessions: StudySession[];
  workouts: Workout[];
  sleepLogs: SleepLog[];
  journalEntries: JournalEntry[];
  timeline: TimelineActivity[];
  reminders: Reminder[];
  insights: DailyInsight[];
  challenges: Challenge[];
  badges: Badge[];
  
  // Actions
  updateProfile: (updates: Partial<UserProfile>) => void;
  addHydration: (amountMl: number) => void;
  toggleHabit: (habitId: string, dateStr?: string) => void;
  createHabit: (habit: Omit<Habit, 'id' | 'currentStreak' | 'bestStreak' | 'completedDates'>) => void;
  deleteHabit: (habitId: string) => void;
  
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  
  logWorkout: (workout: Omit<Workout, 'id' | 'completedAt'>) => void;
  deleteWorkout: (workoutId: string) => void;
  
  logStudySession: (session: Omit<StudySession, 'id' | 'timestamp'>) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  
  logSleep: (sleep: Omit<SleepLog, 'id'>) => void;
  saveJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  
  addTimelineActivity: (act: Omit<TimelineActivity, 'id' | 'completed'>) => void;
  toggleTimelineActivity: (actId: string) => void;
  deleteTimelineActivity: (actId: string) => void;
  generateSmartSchedule: () => void;
  
  addReminder: (rem: Omit<Reminder, 'id'>) => void;
  toggleReminder: (remId: string) => void;
  deleteReminder: (remId: string) => void;
  
  toggleChallenge: (challengeId: string) => void;
  
  addXP: (amount: number) => void;
  resetAllData: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;
  
  // Quick Log Modal state
  quickAddOpen: boolean;
  setQuickAddOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'lifeos_app_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ViewTab>('home');
  const [quickAddOpen, setQuickAddOpen] = useState<boolean>(false);

  // Core State
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [hydrationLogs, setHydrationLogs] = useState<HydrationLog[]>(initialHydrationLogs);
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [studySessions, setStudySessions] = useState<StudySession[]>(initialStudySessions);
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>(initialSleepLogs);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(initialJournalEntries);
  const [timeline, setTimeline] = useState<TimelineActivity[]>(initialTimelineActivities);
  const [reminders, setReminders] = useState<Reminder[]>(initialReminders);
  const [insights] = useState<DailyInsight[]>(dailyInsightsList);
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [badges, setBadges] = useState<Badge[]>(initialBadges);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.hydrationLogs) setHydrationLogs(parsed.hydrationLogs);
        if (parsed.habits) setHabits(parsed.habits);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.subjects) setSubjects(parsed.subjects);
        if (parsed.studySessions) setStudySessions(parsed.studySessions);
        if (parsed.workouts) setWorkouts(parsed.workouts);
        if (parsed.sleepLogs) setSleepLogs(parsed.sleepLogs);
        if (parsed.journalEntries) setJournalEntries(parsed.journalEntries);
        if (parsed.timeline) setTimeline(parsed.timeline);
        if (parsed.reminders) setReminders(parsed.reminders);
        if (parsed.challenges) setChallenges(parsed.challenges);
        if (parsed.badges) setBadges(parsed.badges);
      }
    } catch (e) {
      console.warn('Failed to load local state:', e);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    try {
      const stateToSave = {
        profile, hydrationLogs, habits, tasks, subjects, 
        studySessions, workouts, sleepLogs, journalEntries, 
        timeline, reminders, challenges, badges
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }, [profile, hydrationLogs, habits, tasks, subjects, studySessions, workouts, sleepLogs, journalEntries, timeline, reminders, challenges, badges]);

  // Trigger celebration effect
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.8 }
      });
    } catch {
      // fallback
    }
  };

  const addXP = (amount: number) => {
    setProfile(prev => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 100) + 1;
      if (newLevel > prev.level) {
        sendLocalNotification('🎉 Level Up!', { body: `Congratulations ${prev.name}! You reached Level ${newLevel} on Life OS!` });
        triggerConfetti();
      }
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const addHydration = (amountMl: number) => {
    const newLog: HydrationLog = {
      id: 'h-' + Date.now(),
      timestamp: new Date().toISOString(),
      amountMl
    };
    setHydrationLogs(prev => [newLog, ...prev]);
    addXP(10);
    
    // Check hydration habit check
    const todayStr = new Date().toISOString().split('T')[0];
    setHabits(prev => prev.map(h => {
      if (h.iconName === 'Droplet' && !h.completedDates.includes(todayStr)) {
        return {
          ...h,
          currentStreak: h.currentStreak + 1,
          bestStreak: Math.max(h.bestStreak, h.currentStreak + 1),
          completedDates: [...h.completedDates, todayStr]
        };
      }
      return h;
    }));
  };

  const toggleHabit = (habitId: string, customDateStr?: string) => {
    const dateStr = customDateStr || new Date().toISOString().split('T')[0];
    
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const isCompleted = h.completedDates.includes(dateStr);
        let newDates: string[];
        let newStreak = h.currentStreak;
        
        if (isCompleted) {
          newDates = h.completedDates.filter(d => d !== dateStr);
          newStreak = Math.max(0, h.currentStreak - 1);
        } else {
          newDates = [...h.completedDates, dateStr];
          newStreak = h.currentStreak + 1;
          addXP(20);
          triggerConfetti();
        }
        
        return {
          ...h,
          completedDates: newDates,
          currentStreak: newStreak,
          bestStreak: Math.max(h.bestStreak, newStreak)
        };
      }
      return h;
    }));
  };

  const createHabit = (habit: Omit<Habit, 'id' | 'currentStreak' | 'bestStreak' | 'completedDates'>) => {
    const newHabit: Habit = {
      ...habit,
      id: 'hab-' + Date.now(),
      currentStreak: 0,
      bestStreak: 0,
      completedDates: []
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const deleteHabit = (habitId: string) => {
    setHabits(prev => prev.filter(h => h.id !== habitId));
  };

  const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: 't-' + Date.now(),
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextState = !t.completed;
        if (nextState) {
          addXP(15);
          triggerConfetti();
        }
        return {
          ...t,
          completed: nextState,
          completedAt: nextState ? new Date().toISOString().split('T')[0] : undefined
        };
      }
      return t;
    }));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const logWorkout = (workout: Omit<Workout, 'id' | 'completedAt'>) => {
    const newWorkout: Workout = {
      ...workout,
      id: 'w-' + Date.now(),
      completedAt: new Date().toISOString()
    };
    setWorkouts(prev => [newWorkout, ...prev]);
    addXP(30);
    triggerConfetti();
  };

  const deleteWorkout = (workoutId: string) => {
    setWorkouts(prev => prev.filter(w => w.id !== workoutId));
  };

  const logStudySession = (session: Omit<StudySession, 'id' | 'timestamp'>) => {
    const newSession: StudySession = {
      ...session,
      id: 'ss-' + Date.now(),
      timestamp: new Date().toISOString()
    };
    setStudySessions(prev => [newSession, ...prev]);
    addXP(Math.round(session.durationMins * 0.8));
    triggerConfetti();
  };

  const addSubject = (subject: Omit<Subject, 'id'>) => {
    const newSub: Subject = {
      ...subject,
      id: 'sub-' + Date.now()
    };
    setSubjects(prev => [...prev, newSub]);
  };

  const logSleep = (sleep: Omit<SleepLog, 'id'>) => {
    const newSleep: SleepLog = {
      ...sleep,
      id: 'sl-' + Date.now()
    };
    setSleepLogs(prev => [newSleep, ...prev.filter(s => s.date !== sleep.date)]);
    addXP(25);
  };

  const saveJournalEntry = (entry: Omit<JournalEntry, 'id'>) => {
    const newEntry: JournalEntry = {
      ...entry,
      id: 'j-' + Date.now()
    };
    setJournalEntries(prev => [newEntry, ...prev.filter(j => j.date !== entry.date)]);
    addXP(25);
    triggerConfetti();
  };

  const addTimelineActivity = (act: Omit<TimelineActivity, 'id' | 'completed'>) => {
    const newAct: TimelineActivity = {
      ...act,
      id: 'tl-' + Date.now(),
      completed: false
    };
    setTimeline(prev => [...prev, newAct].sort((a, b) => a.time.localeCompare(b.time)));
  };

  const toggleTimelineActivity = (actId: string) => {
    setTimeline(prev => prev.map(a => a.id === actId ? { ...a, completed: !a.completed } : a));
  };

  const deleteTimelineActivity = (actId: string) => {
    setTimeline(prev => prev.filter(a => a.id !== actId));
  };

  const generateSmartSchedule = () => {
    const smartSchedule: TimelineActivity[] = [
      { id: 'smart-1', time: profile.wakeTime || '06:30', title: 'Wake Up & Sunlight Hydration', category: 'routine', durationMins: 20, completed: false, isRecurring: true },
      { id: 'smart-2', time: '07:00', title: 'Morning Exercise / Stretching', category: 'fitness', durationMins: 30, completed: false, isRecurring: true },
      { id: 'smart-3', time: '08:00', title: 'Healthy Breakfast', category: 'meal', durationMins: 40, completed: false, isRecurring: true },
      { id: 'smart-4', time: '09:00', title: 'Deep Work Focus Block 1', category: 'study', durationMins: 90, completed: false, isRecurring: true },
      { id: 'smart-5', time: '11:00', title: 'Hydration & Movement Break', category: 'health', durationMins: 15, completed: false, isRecurring: true },
      { id: 'smart-6', time: '13:00', title: 'Lunch & Relax', category: 'meal', durationMins: 60, completed: false, isRecurring: true },
      { id: 'smart-7', time: '15:00', title: 'Afternoon Study & Priority Tasks', category: 'study', durationMins: 90, completed: false, isRecurring: true },
      { id: 'smart-8', time: '17:30', title: 'Outdoor Walk / Social Challenge', category: 'fitness', durationMins: 45, completed: false, isRecurring: true },
      { id: 'smart-9', time: '19:30', title: 'Dinner & Leisure', category: 'meal', durationMins: 60, completed: false, isRecurring: true },
      { id: 'smart-10', time: '21:00', title: 'Reading & Daily Reflection', category: 'leisure', durationMins: 30, completed: false, isRecurring: true },
      { id: 'smart-11', time: profile.sleepTime || '22:30', title: 'Wind Down & Sleep', category: 'routine', durationMins: 30, completed: false, isRecurring: true },
    ];
    setTimeline(smartSchedule);
    triggerConfetti();
  };

  const addReminder = (rem: Omit<Reminder, 'id'>) => {
    const newRem: Reminder = {
      ...rem,
      id: 'rem-' + Date.now()
    };
    setReminders(prev => [...prev, newRem]);
  };

  const toggleReminder = (remId: string) => {
    setReminders(prev => prev.map(r => r.id === remId ? { ...r, enabled: !r.enabled } : r));
  };

  const deleteReminder = (remId: string) => {
    setReminders(prev => prev.filter(r => r.id !== remId));
  };

  const toggleChallenge = (challengeId: string) => {
    setChallenges(prev => prev.map(c => {
      if (c.id === challengeId) {
        const nextState = !c.completedToday;
        if (nextState) {
          addXP(25);
          triggerConfetti();
        }
        return {
          ...c,
          completedToday: nextState,
          streak: nextState ? c.streak + 1 : Math.max(0, c.streak - 1)
        };
      }
      return c;
    }));
  };

  const resetAllData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setProfile(initialProfile);
    setHydrationLogs(initialHydrationLogs);
    setHabits(initialHabits);
    setTasks(initialTasks);
    setSubjects(initialSubjects);
    setStudySessions(initialStudySessions);
    setWorkouts(initialWorkouts);
    setSleepLogs(initialSleepLogs);
    setJournalEntries(initialJournalEntries);
    setTimeline(initialTimelineActivities);
    setReminders(initialReminders);
    setChallenges(initialChallenges);
    setBadges(initialBadges);
  };

  const exportDataJSON = () => {
    const exportObject = {
      profile, hydrationLogs, habits, tasks, subjects, 
      studySessions, workouts, sleepLogs, journalEntries, 
      timeline, reminders, challenges, badges
    };
    return JSON.stringify(exportObject, null, 2);
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.hydrationLogs) setHydrationLogs(parsed.hydrationLogs);
      if (parsed.habits) setHabits(parsed.habits);
      if (parsed.tasks) setTasks(parsed.tasks);
      if (parsed.subjects) setSubjects(parsed.subjects);
      if (parsed.studySessions) setStudySessions(parsed.studySessions);
      if (parsed.workouts) setWorkouts(parsed.workouts);
      if (parsed.sleepLogs) setSleepLogs(parsed.sleepLogs);
      if (parsed.journalEntries) setJournalEntries(parsed.journalEntries);
      if (parsed.timeline) setTimeline(parsed.timeline);
      if (parsed.reminders) setReminders(parsed.reminders);
      if (parsed.challenges) setChallenges(parsed.challenges);
      if (parsed.badges) setBadges(parsed.badges);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <AppContext.Provider value={{
      profile, activeTab, setActiveTab, hydrationLogs, habits, tasks,
      subjects, studySessions, workouts, sleepLogs, journalEntries,
      timeline, reminders, insights, challenges, badges,
      updateProfile, addHydration, toggleHabit, createHabit, deleteHabit,
      addTask, toggleTask, deleteTask, logWorkout, deleteWorkout,
      logStudySession, addSubject, logSleep, saveJournalEntry,
      addTimelineActivity, toggleTimelineActivity, deleteTimelineActivity, generateSmartSchedule,
      addReminder, toggleReminder, deleteReminder, toggleChallenge,
      addXP, resetAllData, exportDataJSON, importDataJSON,
      quickAddOpen, setQuickAddOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
