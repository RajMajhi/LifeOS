export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskCategory = 'general' | 'study' | 'work' | 'personal' | 'health' | 'finance';
export type WorkoutCategory = 'walking' | 'running' | 'cycling' | 'strength' | 'bodyweight' | 'yoga' | 'stretching' | 'meditation' | 'sports' | 'custom';
export type MoodType = 'great' | 'good' | 'okay' | 'low' | 'difficult';
export type ThemeMode = 'dark' | 'light' | 'system';
export type AccentColor = 'indigo' | 'emerald' | 'violet' | 'amber' | 'ocean';
export type ViewTab = 'home' | 'timeline' | 'hydration' | 'fitness' | 'study' | 'tasks' | 'habits' | 'sleep' | 'journal' | 'grow' | 'learn' | 'analytics' | 'profile';

export interface UserProfile {
  name: string;
  wakeTime: string; // e.g. "07:00"
  sleepTime: string; // e.g. "23:00"
  dailyWaterGoalMl: number;
  dailyStudyGoalMins: number;
  weeklyExerciseDaysGoal: number;
  onboardingCompleted: boolean;
  xp: number;
  level: number;
  unlockedBadges: string[];
  themeMode: ThemeMode;
  accentColor: AccentColor;
  notificationsEnabled: boolean;
}

export interface HydrationLog {
  id: string;
  timestamp: string; // ISO string
  amountMl: number;
}

export interface Workout {
  id: string;
  title: string;
  category: WorkoutCategory;
  durationMins: number;
  caloriesBurned?: number;
  setsReps?: string;
  distanceKm?: number;
  steps?: number;
  notes?: string;
  completedAt: string; // ISO string
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  targetMinsPerWeek: number;
}

export interface StudySession {
  id: string;
  subjectId: string;
  subjectName: string;
  durationMins: number;
  notes?: string;
  timestamp: string; // ISO string
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category: TaskCategory;
  dueDate?: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  completed: boolean;
  completedAt?: string;
  estimatedMins?: number;
}

export interface Habit {
  id: string;
  title: string;
  category: string;
  iconName: string;
  targetDaysPerWeek: number;
  color: string;
  currentStreak: number;
  bestStreak: number;
  completedDates: string[]; // YYYY-MM-DD array
}

export interface SleepLog {
  id: string;
  date: string; // YYYY-MM-DD
  bedtime: string; // e.g. "23:00"
  wakeTime: string; // e.g. "07:15"
  durationHours: number;
  qualityRating: number; // 1 to 5
  notes?: string;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodType;
  energyLevel: number; // 1 to 10
  stressLevel: number; // 1 to 10
  gratitude: string;
  whatWentWell: string;
  couldImprove: string;
  whatILearned: string;
  tomorrowPriority: string;
}

export type TimelineCategory = 'routine' | 'work' | 'study' | 'fitness' | 'meal' | 'leisure' | 'health';

export interface TimelineActivity {
  id: string;
  time: string; // e.g. "07:30"
  title: string;
  category: TimelineCategory;
  durationMins: number;
  completed: boolean;
  isRecurring?: boolean;
}

export interface Reminder {
  id: string;
  title: string;
  time: string; // HH:mm
  type: 'water' | 'exercise' | 'study' | 'stretch' | 'meditation' | 'meal' | 'sleep' | 'task' | 'custom';
  recurringDays: number[]; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  enabled: boolean;
}

export interface DailyInsight {
  id: string;
  category: 'Psychology' | 'Human Body' | 'Productivity' | 'Nutrition' | 'Neuroscience' | 'Science';
  title: string;
  content: string;
  coolFact: string;
  whyItMatters: string;
  source: string;
}

export interface Challenge {
  id: string;
  category: 'Communication' | 'Confidence' | 'Discipline' | 'Productivity' | 'Emotional Intelligence' | 'Leadership' | 'Social Skills';
  title: string;
  description: string;
  completedToday: boolean;
  streak: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}
