import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';

// Layout
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { QuickAddModal } from './components/layout/QuickAddModal';
import { OnboardingModal } from './components/layout/OnboardingModal';

// Views
import { TodayScore } from './components/dashboard/TodayScore';
import { AICoachCard } from './components/dashboard/AICoachCard';
import { HydrationCard } from './components/dashboard/HydrationCard';
import { ExerciseCard } from './components/dashboard/ExerciseCard';
import { StudyCard } from './components/dashboard/StudyCard';
import { TasksCard } from './components/dashboard/TasksCard';
import { HabitsCard } from './components/dashboard/HabitsCard';
import { DailyInsightCard } from './components/dashboard/DailyInsightCard';

import { TimelineView } from './components/timeline/TimelineView';
import { HydrationTracker } from './components/hydration/HydrationTracker';
import { FitnessTracker } from './components/fitness/FitnessTracker';
import { StudyTracker } from './components/study/StudyTracker';
import { TaskManager } from './components/tasks/TaskManager';
import { HabitTracker } from './components/habits/HabitTracker';
import { SleepTracker } from './components/sleep/SleepTracker';
import { JournalTracker } from './components/journal/JournalTracker';
import { GrowView } from './components/grow/GrowView';
import { LearnView } from './components/learn/LearnView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { ProfileView } from './components/profile/ProfileView';

const MainAppContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="app-container">
      <Navigation />

      <main className="main-content">
        <Header />

        {/* Dynamic Section Views */}
        {activeTab === 'home' && (
          <div className="page-wrapper animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <TodayScore />
            <AICoachCard />

            <div className="dashboard-cards-grid">
              <HydrationCard />
              <ExerciseCard />
              <StudyCard />
              <TasksCard />
            </div>

            <HabitsCard />
            <DailyInsightCard />

            <style>{`
              .dashboard-cards-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 20px;
              }

              @media (min-width: 768px) {
                .dashboard-cards-grid {
                  grid-template-columns: 1fr 1fr;
                }
              }
            `}</style>
          </div>
        )}

        {activeTab === 'timeline' && <TimelineView />}
        {activeTab === 'hydration' && <HydrationTracker />}
        {activeTab === 'fitness' && <FitnessTracker />}
        {activeTab === 'study' && <StudyTracker />}
        {activeTab === 'tasks' && <TaskManager />}
        {activeTab === 'habits' && <HabitTracker />}
        {activeTab === 'sleep' && <SleepTracker />}
        {activeTab === 'journal' && <JournalTracker />}
        {activeTab === 'grow' && <GrowView />}
        {activeTab === 'learn' && <LearnView />}
        {activeTab === 'analytics' && <AnalyticsView />}
        {activeTab === 'profile' && <ProfileView />}
      </main>

      <QuickAddModal />
      <OnboardingModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppProvider>
        <MainAppContent />
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;
