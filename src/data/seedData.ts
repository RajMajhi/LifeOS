import { 
  UserProfile, HydrationLog, Workout, Subject, StudySession, 
  Task, Habit, SleepLog, JournalEntry, TimelineActivity, 
  Reminder, DailyInsight, Challenge, Badge 
} from '../types';

export const initialProfile: UserProfile = {
  name: "Alex",
  wakeTime: "06:30",
  sleepTime: "22:30",
  dailyWaterGoalMl: 2500,
  dailyStudyGoalMins: 120,
  weeklyExerciseDaysGoal: 4,
  onboardingCompleted: true,
  xp: 340,
  level: 3,
  unlockedBadges: ["water_hero", "first_step", "focus_apprentice"],
  themeMode: "dark",
  accentColor: "indigo",
  notificationsEnabled: true
};

const getTodayDateStr = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const initialHydrationLogs: HydrationLog[] = [
  { id: 'h-1', timestamp: new Date(Date.now() - 5 * 3600 * 1000).toISOString(), amountMl: 500 },
  { id: 'h-2', timestamp: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), amountMl: 250 },
  { id: 'h-3', timestamp: new Date(Date.now() - 1 * 3600 * 1000).toISOString(), amountMl: 500 },
];

export const initialHabits: Habit[] = [
  { id: 'hab-1', title: 'Wake up by 6:30 AM', category: 'Health', iconName: 'Sun', targetDaysPerWeek: 7, color: '#f59e0b', currentStreak: 5, bestStreak: 12, completedDates: [getTodayDateStr(-1), getTodayDateStr(-2), getTodayDateStr(-3), getTodayDateStr(-4), getTodayDateStr(-5)] },
  { id: 'hab-2', title: 'Drink 2.5L Water', category: 'Health', iconName: 'Droplet', targetDaysPerWeek: 7, color: '#3b82f6', currentStreak: 3, bestStreak: 8, completedDates: [getTodayDateStr(0), getTodayDateStr(-1), getTodayDateStr(-2)] },
  { id: 'hab-3', title: '30-min Exercise', category: 'Fitness', iconName: 'Activity', targetDaysPerWeek: 5, color: '#ef4444', currentStreak: 2, bestStreak: 6, completedDates: [getTodayDateStr(0), getTodayDateStr(-1)] },
  { id: 'hab-4', title: 'Study / Deep Work', category: 'Productivity', iconName: 'BookOpen', targetDaysPerWeek: 6, color: '#8b5cf6', currentStreak: 4, bestStreak: 9, completedDates: [getTodayDateStr(0), getTodayDateStr(-1), getTodayDateStr(-2), getTodayDateStr(-3)] },
  { id: 'hab-5', title: 'Read 15 Pages', category: 'Learning', iconName: 'BookMarked', targetDaysPerWeek: 7, color: '#10b981', currentStreak: 6, bestStreak: 14, completedDates: [getTodayDateStr(-1), getTodayDateStr(-2), getTodayDateStr(-3), getTodayDateStr(-4), getTodayDateStr(-5), getTodayDateStr(-6)] },
  { id: 'hab-6', title: '10-min Meditation', category: 'Mindfulness', iconName: 'Smile', targetDaysPerWeek: 7, color: '#ec4899', currentStreak: 1, bestStreak: 5, completedDates: [getTodayDateStr(0)] },
  { id: 'hab-7', title: 'Posture & Stretching', category: 'Health', iconName: 'Zap', targetDaysPerWeek: 7, color: '#06b6d4', currentStreak: 0, bestStreak: 4, completedDates: [getTodayDateStr(-2)] },
  { id: 'hab-8', title: 'Sleep by 10:30 PM', category: 'Health', iconName: 'Moon', targetDaysPerWeek: 7, color: '#6366f1', currentStreak: 2, bestStreak: 7, completedDates: [getTodayDateStr(-1), getTodayDateStr(-2)] },
];

export const initialTasks: Task[] = [
  { id: 't-1', title: 'Finish Mathematics Problem Set', description: 'Complete questions 1 to 15 in Chapter 4', priority: 'high', category: 'study', dueDate: getTodayDateStr(), dueTime: '16:00', completed: false, estimatedMins: 60 },
  { id: 't-2', title: 'Review Neuroscience Daily Card', description: 'Take quick notes on neuroplasticity concepts', priority: 'medium', category: 'personal', dueDate: getTodayDateStr(), dueTime: '18:30', completed: true, completedAt: getTodayDateStr(), estimatedMins: 15 },
  { id: 't-3', title: 'Evening 5km Jog or Walk', description: 'Keep steady pace in the park', priority: 'medium', category: 'health', dueDate: getTodayDateStr(), dueTime: '17:30', completed: false, estimatedMins: 45 },
  { id: 't-4', title: 'Organize Weekly Study Schedule', description: 'Block out exam prep hours for next week', priority: 'urgent', category: 'study', dueDate: getTodayDateStr(1), dueTime: '10:00', completed: false, estimatedMins: 30 },
  { id: 't-5', title: 'Hydration Target Check-in', description: 'Log afternoon water goal', priority: 'low', category: 'health', dueDate: getTodayDateStr(), dueTime: '14:00', completed: true, completedAt: getTodayDateStr(), estimatedMins: 5 },
];

export const initialSubjects: Subject[] = [
  { id: 'sub-1', name: 'Mathematics & Calculus', color: '#6366f1', targetMinsPerWeek: 300 },
  { id: 'sub-2', name: 'Computer Science & AI', color: '#06b6d4', targetMinsPerWeek: 420 },
  { id: 'sub-3', name: 'Physics & General Science', color: '#f59e0b', targetMinsPerWeek: 240 },
  { id: 'sub-4', name: 'Language & Communication', color: '#10b981', targetMinsPerWeek: 180 },
];

export const initialStudySessions: StudySession[] = [
  { id: 'ss-1', subjectId: 'sub-2', subjectName: 'Computer Science & AI', durationMins: 45, notes: 'Mastered React state optimization & custom hooks.', timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString() },
  { id: 'ss-2', subjectId: 'sub-1', subjectName: 'Mathematics & Calculus', durationMins: 35, notes: 'Solved 8 derivative integration problems.', timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString() },
];

export const initialWorkouts: Workout[] = [
  { id: 'w-1', title: 'Morning Cardio & Jog', category: 'running', durationMins: 25, caloriesBurned: 220, distanceKm: 3.2, steps: 4100, completedAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString() },
];

export const initialSleepLogs: SleepLog[] = [
  { id: 'sl-1', date: getTodayDateStr(0), bedtime: '22:45', wakeTime: '06:30', durationHours: 7.75, qualityRating: 4, notes: 'Felt refreshed after 10-min meditation before bed.' },
  { id: 'sl-2', date: getTodayDateStr(-1), bedtime: '23:00', wakeTime: '06:35', durationHours: 7.58, qualityRating: 4, notes: 'Slept continuously.' },
  { id: 'sl-3', date: getTodayDateStr(-2), bedtime: '22:30', wakeTime: '06:30', durationHours: 8.0, qualityRating: 5, notes: 'Deep restful sleep.' },
];

export const initialJournalEntries: JournalEntry[] = [
  { 
    id: 'j-1', 
    date: getTodayDateStr(0), 
    mood: 'great', 
    energyLevel: 8, 
    stressLevel: 3, 
    gratitude: 'Grateful for good coffee, clear morning focus, and staying consistent with exercise.', 
    whatWentWell: 'Completed my study goals ahead of time and hit 1,250ml water before noon.', 
    couldImprove: 'Avoid checking phone notifications during deep work sessions.', 
    whatILearned: 'Neuroplasticity speeds up when learning is followed by brief relaxation breaks.', 
    tomorrowPriority: 'Conquer the advanced calculus practice set early in the morning.' 
  }
];

export const initialTimelineActivities: TimelineActivity[] = [
  { id: 'tl-1', time: '06:30', title: 'Wake Up & Sunlight Exposure', category: 'routine', durationMins: 15, completed: true, isRecurring: true },
  { id: 'tl-2', time: '06:45', title: 'Hydrate (500ml) & Morning Stretch', category: 'health', durationMins: 15, completed: true, isRecurring: true },
  { id: 'tl-3', time: '07:00', title: 'Morning Workout / Jog', category: 'fitness', durationMins: 30, completed: true, isRecurring: true },
  { id: 'tl-4', time: '08:00', title: 'Nutritious Breakfast', category: 'meal', durationMins: 45, completed: true, isRecurring: true },
  { id: 'tl-5', time: '09:00', title: 'Deep Work: Computer Science Session 1', category: 'study', durationMins: 90, completed: true, isRecurring: true },
  { id: 'tl-6', time: '11:00', title: 'Hydration & Walk Break', category: 'health', durationMins: 15, completed: true, isRecurring: true },
  { id: 'tl-7', time: '13:00', title: 'Healthy Lunch & Relaxation', category: 'meal', durationMins: 60, completed: false, isRecurring: true },
  { id: 'tl-8', time: '15:00', title: 'Study Session: Mathematics Problem Solving', category: 'study', durationMins: 60, completed: false, isRecurring: true },
  { id: 'tl-9', time: '17:30', title: 'Evening Walk / Outdoor Sport', category: 'fitness', durationMins: 45, completed: false, isRecurring: true },
  { id: 'tl-10', time: '19:00', title: 'Personal Reading & Growth Lesson', category: 'leisure', durationMins: 30, completed: false, isRecurring: true },
  { id: 'tl-11', time: '21:30', title: 'Daily Reflection & Journaling', category: 'routine', durationMins: 15, completed: false, isRecurring: true },
  { id: 'tl-12', time: '22:30', title: 'Wind Down & Sleep', category: 'routine', durationMins: 30, completed: false, isRecurring: true },
];

export const initialReminders: Reminder[] = [
  { id: 'rem-1', title: 'Drink a fresh glass of water', time: '10:00', type: 'water', recurringDays: [0, 1, 2, 3, 4, 5, 6], enabled: true },
  { id: 'rem-2', title: 'Time for 10-minute focus break & stretch', time: '11:30', type: 'stretch', recurringDays: [1, 2, 3, 4, 5], enabled: true },
  { id: 'rem-3', title: 'Start afternoon Focus Study session', time: '15:00', type: 'study', recurringDays: [1, 2, 3, 4, 5], enabled: true },
  { id: 'rem-4', title: 'Prepare for wind-down & screen-free sleep', time: '22:00', type: 'sleep', recurringDays: [0, 1, 2, 3, 4, 5, 6], enabled: true },
];

export const dailyInsightsList: DailyInsight[] = [
  {
    id: 'ins-1',
    category: 'Neuroscience',
    title: 'The 20-Minute Focus Curve & NSDR',
    content: 'Your brain operates in 90-minute ultradian cycles. Taking a 5-10 minute Non-Sleep Deep Rest (NSDR) break doubles retention and restores dopamine reserves.',
    coolFact: 'Just 10 minutes of NSDR or eyes-closed quiet resting accelerates motor and cognitive skill acquisition by 300%.',
    whyItMatters: 'Working continuously without short breaks degrades decision-making quality by over 40% after 2 hours.',
    source: 'Stanford Neuroscience / Dr. Andrew Huberman'
  },
  {
    id: 'ins-2',
    category: 'Human Body',
    title: 'Morning Sunlight & Circadian Rhythm',
    content: 'Viewing natural morning light within 30-60 minutes of waking triggers a healthy cortisol spike that boosts mood, alertness, and sets your night-time sleep timer.',
    coolFact: 'Sunlight contains millions of lux units compared to indoor lights, activating melanopsin retinal cells directly linked to your brain’s master clock.',
    whyItMatters: 'Better daytime energy directly improves night-time sleep quality without sleep aids.',
    source: 'Journal of Biological Rhythms'
  },
  {
    id: 'ins-3',
    category: 'Psychology',
    title: 'The 2-Minute Action Rule',
    content: 'If a self-improvement micro-task takes less than two minutes (drinking a glass of water, placing your shoes by the door), do it instantly.',
    coolFact: 'Action precedes motivation, not the other way around. Executing micro-actions releases immediate dopamine.',
    whyItMatters: 'Overcoming friction in tiny steps eliminates procrastination loops.',
    source: 'Atomic Habits / James Clear'
  },
  {
    id: 'ins-4',
    category: 'Nutrition',
    title: 'Hydration and Brain Performance',
    content: 'Even a subtle 1-2% drop in body hydration reduces cognitive focus, short-term memory, and processing speed.',
    coolFact: 'The human brain is roughly 73% water. Hydrating first thing in the morning replaces overnight fluid loss.',
    whyItMatters: 'Drinking 500ml water immediately upon waking increases metabolic rate by up to 30%.',
    source: 'Journal of Nutrition & Physiological Reviews'
  }
];

export const initialChallenges: Challenge[] = [
  { id: 'ch-1', category: 'Communication', title: 'Active Listening Warmup', description: 'In your next conversation today, listen completely without interrupting or planning your reply until they finish.', completedToday: true, streak: 3 },
  { id: 'ch-2', category: 'Confidence', title: 'Eye Contact Challenge', description: 'Maintain warm, natural eye contact during greetings today.', completedToday: false, streak: 1 },
  { id: 'ch-3', category: 'Discipline', title: 'No Phone First 30 Mins', description: 'Avoid social media or email for the first 30 minutes after waking up.', completedToday: true, streak: 4 },
  { id: 'ch-4', category: 'Productivity', title: 'Single-Tasking Power Block', description: 'Work on one priority task for 25 continuous minutes with zero browser tab switching.', completedToday: false, streak: 2 },
  { id: 'ch-5', category: 'Emotional Intelligence', title: 'Gratitude Reflection', description: 'Write down 3 specific things you are genuinely thankful for today.', completedToday: true, streak: 5 },
];

export const initialBadges: Badge[] = [
  { id: 'water_hero', title: 'Hydration Hero', description: 'Log 2,500ml water in a single day', icon: 'Droplet', unlocked: true },
  { id: 'first_step', title: 'Day 1 Champion', description: 'Complete your first habit on Life OS', icon: 'Award', unlocked: true },
  { id: 'focus_apprentice', title: 'Focus Apprentice', description: 'Complete a 45+ minute study session', icon: 'Clock', unlocked: true },
  { id: 'workout_warrior', title: '7-Day Workout Streak', description: 'Log workouts on 7 consecutive days', icon: 'Flame', unlocked: false },
  { id: 'scholar_master', title: '10-Hour Study Week', description: 'Log 10 total hours of deep study in a single week', icon: 'BookOpen', unlocked: false },
  { id: 'zen_mind', title: 'Inner Calm', description: 'Log 5 days of mood reflections & meditation', icon: 'Smile', unlocked: false },
];
