import { useQuery } from "@tanstack/react-query";
import TopAppBar from "@/components/top-app-bar";
import StatsCard from "@/components/stats-card";
import VocabularyCard from "@/components/vocabulary-card";
import MedicationCard from "@/components/medication-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  PillBottle, 
  Calendar, 
  TrendingUp, 
  Play, 
  Check, 
  ChevronRight,
  Clock,
  Bell
} from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  const { data: dashboardStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard-stats"],
  });

  const { data: vocabularyWords, isLoading: vocabLoading } = useQuery({
    queryKey: ["/api/vocabulary"],
  });

  const { data: medications, isLoading: medsLoading } = useQuery({
    queryKey: ["/api/medications"],
  });

  const { data: vocabProgress } = useQuery({
    queryKey: ["/api/vocabulary-progress"],
  });

  const { data: currentLessons } = useQuery({
    queryKey: ["/api/lessons"],
  });

  const { data: lessonProgress } = useQuery({
    queryKey: ["/api/lesson-progress"],
  });

  // Get current lesson and progress
  const currentLesson = currentLessons?.[0];
  const currentLessonProgress = lessonProgress?.find(p => p.lessonId === currentLesson?.id);

  // Get vocabulary words with progress
  const wordsWithProgress = vocabularyWords?.map(word => {
    const progress = vocabProgress?.find(p => p.wordId === word.id);
    return {
      ...word,
      masteryLevel: progress?.masteryLevel || 0,
      masteryPercentage: Math.round(((progress?.masteryLevel || 0) / 5) * 100)
    };
  }) || [];

  // Get next medication due
  const nextMedication = medications?.find(med => {
    // This is simplified - in a real app you'd check against current time
    return med.isActive;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background-main">
      <TopAppBar />
      
      <main className="flex-1 pb-20">
        {/* Dashboard Overview */}
        <section className="px-4 py-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-text-primary mb-2" data-testid="greeting-text">
              Good morning, Alex!
            </h2>
            <p className="text-text-secondary" data-testid="subtitle-text">
              Stay on track with your learning and health goals
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              icon={<GraduationCap className="text-primary" />}
              value={statsLoading ? "..." : dashboardStats?.wordsLearned || "0"}
              label="Words Learned"
              sublabel="Today"
              bgColor="bg-primary/10"
              data-testid="stats-words-learned"
            />
            
            <StatsCard
              icon={<PillBottle className="text-secondary" />}
              value={statsLoading ? "..." : dashboardStats?.medicationsTaken || "0/0"}
              label="Medications"
              sublabel="Taken today"
              bgColor="bg-secondary/10"
              data-testid="stats-medications-taken"
            />
            
            <StatsCard
              icon={<Clock className="text-accent" />}
              value={statsLoading ? "..." : dashboardStats?.studyStreak || "0"}
              label="Day Streak"
              sublabel="Learning"
              bgColor="bg-accent/10"
              data-testid="stats-study-streak"
            />
            
            <StatsCard
              icon={<Bell className="text-red-500" />}
              value={statsLoading ? "..." : dashboardStats?.upcomingReminders || "0"}
              label="Reminders"
              sublabel="Next 2 hours"
              bgColor="bg-red-50"
              data-testid="stats-upcoming-reminders"
            />
          </div>

          {/* Quick Actions */}
          <Card className="mb-6 card-shadow" data-testid="quick-actions-card">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Button
                  variant="ghost"
                  className="flex flex-col items-center p-4 h-auto bg-primary/5 hover:bg-primary/10"
                  onClick={() => setLocation("/learning")}
                  data-testid="button-start-learning"
                >
                  <Play className="text-primary text-xl mb-2" />
                  <span className="text-sm font-medium text-text-primary">Start Learning</span>
                </Button>
                
                <Button
                  variant="ghost"
                  className="flex flex-col items-center p-4 h-auto bg-secondary/5 hover:bg-secondary/10"
                  onClick={() => setLocation("/medications")}
                  data-testid="button-log-medication"
                >
                  <Check className="text-secondary text-xl mb-2" />
                  <span className="text-sm font-medium text-text-primary">Log Medication</span>
                </Button>
                
                <Button
                  variant="ghost"
                  className="flex flex-col items-center p-4 h-auto bg-accent/5 hover:bg-accent/10"
                  onClick={() => setLocation("/calendar")}
                  data-testid="button-view-schedule"
                >
                  <Calendar className="text-accent text-xl mb-2" />
                  <span className="text-sm font-medium text-text-primary">View Schedule</span>
                </Button>
                
                <Button
                  variant="ghost"
                  className="flex flex-col items-center p-4 h-auto bg-purple-50 hover:bg-purple-100"
                  onClick={() => setLocation("/progress")}
                  data-testid="button-view-progress"
                >
                  <TrendingUp className="text-purple-600 text-xl mb-2" />
                  <span className="text-sm font-medium text-text-primary">View Progress</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Language Learning Section */}
        <section className="px-4 py-6 bg-surface" data-testid="language-learning-section">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Language Learning</h2>
            <Button 
              variant="ghost" 
              className="text-primary font-medium hover:text-primary/80"
              onClick={() => setLocation("/learning")}
              data-testid="button-view-all-lessons"
            >
              View All
            </Button>
          </div>

          {/* Current Lesson Progress */}
          {currentLesson && (
            <Card className="bg-gradient-to-r from-primary to-primary-light text-white mb-6" data-testid="current-lesson-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold" data-testid="text-lesson-title">
                      {currentLesson.title}
                    </h3>
                    <p className="opacity-90" data-testid="text-lesson-description">
                      {currentLesson.description}
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold" data-testid="text-lesson-progress">
                      {currentLessonProgress?.completionPercentage || 0}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                  <div 
                    className="bg-white h-2 rounded-full transition-all" 
                    style={{ width: `${currentLessonProgress?.completionPercentage || 0}%` }}
                  />
                </div>
                <Button 
                  className="bg-white text-primary hover:bg-gray-50"
                  onClick={() => setLocation("/learning")}
                  data-testid="button-continue-lesson"
                >
                  Continue Learning
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Vocabulary Cards */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-primary mb-4">Today's Vocabulary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {vocabLoading ? (
                <div className="text-text-secondary">Loading vocabulary...</div>
              ) : (
                wordsWithProgress.slice(0, 3).map((word) => (
                  <VocabularyCard 
                    key={word.id} 
                    word={word}
                    data-testid={`vocabulary-card-${word.id}`}
                  />
                ))
              )}
            </div>
          </div>
        </section>

        {/* Medication Management Section */}
        <section className="px-4 py-6" data-testid="medication-section">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Medication Management</h2>
            <Button 
              variant="ghost"
              className="text-primary font-medium hover:text-primary/80"
              onClick={() => setLocation("/medications")}
              data-testid="button-add-medication"
            >
              <span className="mr-1">+</span>Add New
            </Button>
          </div>

          {/* Next Medication Alert */}
          {nextMedication && (
            <Card className="bg-accent/5 border border-accent/20 mb-6" data-testid="next-medication-alert">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Bell className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary" data-testid="text-next-medication-name">
                      {nextMedication.name} {nextMedication.dosage}
                    </h3>
                    <p className="text-text-secondary text-sm" data-testid="text-next-medication-time">
                      Due in 15 minutes (2:30 PM)
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      className="bg-accent hover:bg-accent/90"
                      data-testid="button-take-medication-now"
                    >
                      Take Now
                    </Button>
                    <Button 
                      variant="outline"
                      data-testid="button-snooze-medication"
                    >
                      Snooze
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Today's Schedule */}
          <Card className="card-shadow" data-testid="todays-schedule-card">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Today's Schedule</h3>
              <div className="space-y-4">
                {medsLoading ? (
                  <div className="text-text-secondary">Loading medications...</div>
                ) : medications?.length === 0 ? (
                  <div className="text-text-secondary text-center py-4">
                    No medications scheduled for today
                  </div>
                ) : (
                  medications?.slice(0, 4).map((medication) => (
                    <MedicationCard 
                      key={medication.id} 
                      medication={medication}
                      data-testid={`medication-card-${medication.id}`}
                    />
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
