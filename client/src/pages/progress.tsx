import { useQuery } from "@tanstack/react-query";
import TopAppBar from "@/components/top-app-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Target, 
  Calendar, 
  Award, 
  Book, 
  PillBottle, 
  Clock,
  Brain
} from "lucide-react";

export default function ProgressPage() {
  const { data: vocabularyWords } = useQuery({
    queryKey: ["/api/vocabulary"],
  });

  const { data: vocabProgress } = useQuery({
    queryKey: ["/api/vocabulary-progress"],
  });

  const { data: lessons } = useQuery({
    queryKey: ["/api/lessons"],
  });

  const { data: lessonProgress } = useQuery({
    queryKey: ["/api/lesson-progress"],
  });

  const { data: studySessions } = useQuery({
    queryKey: ["/api/study-sessions"],
  });

  const { data: medications } = useQuery({
    queryKey: ["/api/medications"],
  });

  const { data: medicationLogs } = useQuery({
    queryKey: ["/api/medication-logs"],
  });

  // Calculate learning progress
  const totalWords = vocabularyWords?.length || 0;
  const masteredWords = vocabProgress?.filter(p => p.masteryLevel >= 4).length || 0;
  const vocabularyMastery = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

  const totalLessons = lessons?.length || 0;
  const completedLessons = lessonProgress?.filter(p => p.isCompleted).length || 0;
  const lessonCompletion = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Calculate study time
  const totalStudyTime = studySessions?.reduce((acc, session) => acc + (session.duration || 0), 0) || 0;
  const studyTimeHours = Math.round(totalStudyTime / 60);

  // Calculate medication adherence
  const totalMedicationLogs = medicationLogs?.length || 0;
  const takenMedications = medicationLogs?.filter(log => log.status === "taken").length || 0;
  const adherenceRate = totalMedicationLogs > 0 ? Math.round((takenMedications / totalMedicationLogs) * 100) : 0;

  // Calculate streaks (simplified)
  const currentStreak = 7; // This would be calculated based on consecutive days of activity
  const longestStreak = 14; // This would be the historical longest streak

  // Progress by category
  const progressCategories = [
    {
      category: "Vocabulary",
      progress: vocabularyMastery,
      total: totalWords,
      completed: masteredWords,
      color: "bg-primary",
    },
    {
      category: "Grammar",
      progress: 45,
      total: 20,
      completed: 9,
      color: "bg-secondary",
    },
    {
      category: "Pronunciation",
      progress: 62,
      total: 15,
      completed: 9,
      color: "bg-accent",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background-main">
      <TopAppBar />
      
      <main className="flex-1 pb-20">
        {/* Header */}
        <section className="px-4 py-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-text-primary mb-2" data-testid="page-title">
              Progress Overview
            </h2>
            <p className="text-text-secondary" data-testid="page-subtitle">
              Track your learning journey and medication adherence
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="card-shadow" data-testid="metric-overall-progress">
              <CardContent className="p-4 text-center">
                <TrendingUp className="text-primary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {Math.round((vocabularyMastery + lessonCompletion) / 2)}%
                </div>
                <p className="text-sm text-text-secondary">Overall Progress</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="metric-study-streak">
              <CardContent className="p-4 text-center">
                <Calendar className="text-accent h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">{currentStreak}</div>
                <p className="text-sm text-text-secondary">Day Study Streak</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="metric-study-time">
              <CardContent className="p-4 text-center">
                <Clock className="text-secondary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">{studyTimeHours}h</div>
                <p className="text-sm text-text-secondary">Total Study Time</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="metric-adherence">
              <CardContent className="p-4 text-center">
                <PillBottle className="text-purple-600 h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">{adherenceRate}%</div>
                <p className="text-sm text-text-secondary">Med Adherence</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Learning Progress */}
        <section className="px-4 py-6 bg-surface" data-testid="learning-progress-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Learning Progress</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Skills Breakdown */}
            <Card className="card-shadow" data-testid="skills-breakdown-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>Skills Breakdown</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {progressCategories.map((category) => (
                  <div key={category.category} data-testid={`skill-${category.category.toLowerCase()}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">
                        {category.category}
                      </span>
                      <span className="text-sm text-text-secondary">
                        {category.progress}% ({category.completed}/{category.total})
                      </span>
                    </div>
                    <Progress value={category.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Learning Stats */}
            <Card className="card-shadow" data-testid="learning-stats-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Book className="h-5 w-5" />
                  <span>Learning Statistics</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Lessons Completed</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-lessons-completed">
                    {completedLessons}/{totalLessons}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Words Mastered</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-words-mastered">
                    {masteredWords}/{totalWords}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Study Sessions</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-study-sessions">
                    {studySessions?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Average Accuracy</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-average-accuracy">
                    87%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Longest Streak</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-longest-streak">
                    {longestStreak} days
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Medication Adherence */}
        <section className="px-4 py-6" data-testid="medication-adherence-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Medication Adherence</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Adherence Overview */}
            <Card className="card-shadow" data-testid="adherence-overview-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>This Week's Adherence</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="w-24 h-24 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-3">
                    <span className="text-2xl font-bold text-secondary" data-testid="text-adherence-percentage">
                      {adherenceRate}%
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">Weekly adherence rate</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Doses taken on time</span>
                    <span className="text-sm font-medium text-text-primary" data-testid="text-doses-on-time">
                      {takenMedications}/{totalMedicationLogs}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Missed doses</span>
                    <span className="text-sm font-medium text-text-primary" data-testid="text-missed-doses">
                      {medicationLogs?.filter(log => log.status === "missed").length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Late doses</span>
                    <span className="text-sm font-medium text-text-primary" data-testid="text-late-doses">
                      {medicationLogs?.filter(log => log.status === "late").length || 0}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Medication Stats */}
            <Card className="card-shadow" data-testid="medication-stats-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PillBottle className="h-5 w-5" />
                  <span>Medication Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Active Medications</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-active-medications">
                    {medications?.filter(med => med.isActive).length || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Daily Doses</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-daily-doses">
                    {medications?.reduce((acc, med) => {
                      return acc + (Array.isArray(med.times) ? med.times.length : 0);
                    }, 0) || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Total Logs</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-total-logs">
                    {totalMedicationLogs}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Best Streak</span>
                  <span className="text-sm font-medium text-text-primary" data-testid="text-best-medication-streak">
                    12 days
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Achievements */}
        <section className="px-4 py-6 bg-surface" data-testid="achievements-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Achievements</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="card-shadow" data-testid="achievement-first-lesson">
              <CardContent className="p-4 text-center">
                <Award className="text-accent h-8 w-8 mx-auto mb-2" />
                <h3 className="font-semibold text-text-primary mb-1">First Lesson</h3>
                <p className="text-sm text-text-secondary">Completed your first Spanish lesson</p>
                <Badge variant="secondary" className="mt-2">Learning</Badge>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="achievement-week-streak">
              <CardContent className="p-4 text-center">
                <Calendar className="text-primary h-8 w-8 mx-auto mb-2" />
                <h3 className="font-semibold text-text-primary mb-1">Week Warrior</h3>
                <p className="text-sm text-text-secondary">7-day study streak achieved</p>
                <Badge variant="secondary" className="mt-2">Consistency</Badge>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="achievement-perfect-week">
              <CardContent className="p-4 text-center">
                <Target className="text-secondary h-8 w-8 mx-auto mb-2" />
                <h3 className="font-semibold text-text-primary mb-1">Perfect Week</h3>
                <p className="text-sm text-text-secondary">100% medication adherence</p>
                <Badge variant="secondary" className="mt-2">Health</Badge>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
