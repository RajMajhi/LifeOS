import { UserProfile, Habit, HydrationLog, Workout, StudySession, SleepLog, Task } from '../types';

export interface AICoachInsight {
  id: string;
  type: 'praise' | 'suggestion' | 'pattern' | 'encouragement';
  title: string;
  message: string;
  actionText?: string;
  actionTab?: string;
}

export function generateAICoachInsights(
  profile: UserProfile,
  habits: Habit[],
  hydrationLogs: HydrationLog[],
  workouts: Workout[],
  studySessions: StudySession[],
  sleepLogs: SleepLog[],
  tasks: Task[]
): AICoachInsight[] {
  const insights: AICoachInsight[] = [];
  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Hydration check
  const todayWater = hydrationLogs
    .filter(l => l.timestamp.startsWith(todayStr))
    .reduce((sum, l) => sum + l.amountMl, 0);

  if (todayWater >= profile.dailyWaterGoalMl) {
    insights.push({
      id: 'coach-water-1',
      type: 'praise',
      title: 'Awesome Hydration! 💧',
      message: `You reached your target of ${profile.dailyWaterGoalMl}ml water today! Hydration fuels your focus and energy.`
    });
  } else if (todayWater > 0 && todayWater < profile.dailyWaterGoalMl / 2) {
    insights.push({
      id: 'coach-water-2',
      type: 'suggestion',
      title: 'Afternoon Hydration Boost 🥛',
      message: `You've logged ${todayWater}ml so far. Drink a glass of water now to hit your ${profile.dailyWaterGoalMl}ml daily goal.`,
      actionText: '+250ml Water',
      actionTab: 'hydration'
    });
  }

  // 2. Study Session & Focus pattern
  const todayStudyMins = studySessions
    .filter(s => s.timestamp.startsWith(todayStr))
    .reduce((sum, s) => sum + s.durationMins, 0);

  if (todayStudyMins >= profile.dailyStudyGoalMins) {
    insights.push({
      id: 'coach-study-1',
      type: 'praise',
      title: 'Focus Goal Completed! 📚',
      message: `Great discipline! You studied for ${todayStudyMins} minutes today, hitting your daily focus target.`
    });
  } else {
    const remaining = profile.dailyStudyGoalMins - todayStudyMins;
    insights.push({
      id: 'coach-study-2',
      type: 'pattern',
      title: 'Focus Opportunity ⏱️',
      message: `You have studied ${todayStudyMins}m today with ${remaining}m remaining for your goal. A single 25-minute Pomodoro session will close the gap!`,
      actionText: 'Start Focus Session',
      actionTab: 'study'
    });
  }

  // 3. Workout & Fitness
  if (workouts.length > 0) {
    const latest = workouts[0];
    insights.push({
      id: 'coach-workout-1',
      type: 'encouragement',
      title: 'Fitness Streak Active 🏃',
      message: `Your last workout "${latest.title}" logged ${latest.durationMins} minutes! Movement improves mood and physical endurance.`
    });
  } else {
    insights.push({
      id: 'coach-workout-2',
      type: 'suggestion',
      title: 'Quick 10-Minute Stretch 🧘',
      message: 'No workouts logged yet today. Even a light 10-minute neck and back stretch counteracts long study hours.',
      actionText: 'Log Workout',
      actionTab: 'fitness'
    });
  }

  // 4. Sleep consistency
  if (sleepLogs.length > 0) {
    const avgSleep = sleepLogs.slice(0, 3).reduce((acc, s) => acc + s.durationHours, 0) / Math.min(3, sleepLogs.length);
    if (avgSleep >= 7.5) {
      insights.push({
        id: 'coach-sleep-1',
        type: 'praise',
        title: 'Optimal Sleep Recovery 🌙',
        message: `Your 3-day average sleep duration is ${avgSleep.toFixed(1)} hours. Great sleep consistency boosts memory consolidation.`
      });
    }
  }

  // 5. Tasks check
  const pendingTasks = tasks.filter(t => !t.completed);
  const urgentTasks = pendingTasks.filter(t => t.priority === 'urgent' || t.priority === 'high');

  if (urgentTasks.length > 0) {
    insights.push({
      id: 'coach-task-1',
      type: 'pattern',
      title: 'Priority Task Focus 🎯',
      message: `You have ${urgentTasks.length} high-priority tasks remaining today. Tackle "${urgentTasks[0].title}" first!`,
      actionText: 'View Tasks',
      actionTab: 'tasks'
    });
  } else {
    insights.push({
      id: 'coach-task-2',
      type: 'praise',
      title: 'Tasks Under Control ✨',
      message: 'No urgent pending tasks. Excellent day management!'
    });
  }

  return insights;
}
