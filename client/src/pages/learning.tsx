import { useQuery } from "@tanstack/react-query";
import TopAppBar from "@/components/top-app-bar";
import VocabularyCard from "@/components/vocabulary-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Book, Play, Target, Trophy } from "lucide-react";

export default function Learning() {
  const { data: lessons, isLoading: lessonsLoading } = useQuery({
    queryKey: ["/api/lessons"],
  });

  const { data: vocabularyWords, isLoading: vocabLoading } = useQuery({
    queryKey: ["/api/vocabulary"],
  });

  const { data: vocabProgress } = useQuery({
    queryKey: ["/api/vocabulary-progress"],
  });

  const { data: lessonProgress } = useQuery({
    queryKey: ["/api/lesson-progress"],
  });

  // Calculate overall progress
  const totalWords = vocabularyWords?.length || 0;
  const masteredWords = vocabProgress?.filter(p => p.masteryLevel >= 4).length || 0;
  const overallProgress = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

  // Get vocabulary words with progress
  const wordsWithProgress = vocabularyWords?.map(word => {
    const progress = vocabProgress?.find(p => p.wordId === word.id);
    return {
      ...word,
      masteryLevel: progress?.masteryLevel || 0,
      masteryPercentage: Math.round(((progress?.masteryLevel || 0) / 5) * 100)
    };
  }) || [];

  return (
    <div className="min-h-screen flex flex-col bg-background-main">
      <TopAppBar />
      
      <main className="flex-1 pb-20">
        {/* Learning Overview */}
        <section className="px-4 py-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-text-primary mb-2" data-testid="page-title">
              Language Learning
            </h2>
            <p className="text-text-secondary" data-testid="page-subtitle">
              Master medical Spanish vocabulary and phrases
            </p>
          </div>

          {/* Progress Overview */}
          <Card className="mb-6 card-shadow" data-testid="progress-overview-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Your Progress</h3>
                <div className="flex items-center space-x-2">
                  <Trophy className="text-accent h-5 w-5" />
                  <span className="text-sm text-text-secondary">{masteredWords}/{totalWords} words mastered</span>
                </div>
              </div>
              <Progress value={overallProgress} className="mb-2" data-testid="overall-progress" />
              <p className="text-sm text-text-secondary">{overallProgress}% complete</p>
            </CardContent>
          </Card>

          {/* Learning Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <Card className="card-shadow" data-testid="stat-lessons-completed">
              <CardContent className="p-4 text-center">
                <Book className="text-primary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {lessonProgress?.filter(p => p.isCompleted).length || 0}
                </div>
                <p className="text-sm text-text-secondary">Lessons Completed</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-study-time">
              <CardContent className="p-4 text-center">
                <Play className="text-secondary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {Math.round((lessonProgress?.reduce((acc, p) => acc + (p.timeSpent || 0), 0) || 0) / 60)}h
                </div>
                <p className="text-sm text-text-secondary">Study Time</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-accuracy">
              <CardContent className="p-4 text-center">
                <Target className="text-accent h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">87%</div>
                <p className="text-sm text-text-secondary">Accuracy Rate</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Available Lessons */}
        <section className="px-4 py-6 bg-surface" data-testid="lessons-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Available Lessons</h2>
          
          <div className="space-y-4 mb-8">
            {lessonsLoading ? (
              <div className="text-text-secondary">Loading lessons...</div>
            ) : lessons?.length === 0 ? (
              <div className="text-text-secondary text-center py-8">
                No lessons available yet
              </div>
            ) : (
              lessons?.map((lesson) => {
                const progress = lessonProgress?.find(p => p.lessonId === lesson.id);
                const completionPercentage = progress?.completionPercentage || 0;
                
                return (
                  <Card key={lesson.id} className="card-shadow" data-testid={`lesson-card-${lesson.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-text-primary mb-1" data-testid={`text-lesson-title-${lesson.id}`}>
                            {lesson.title}
                          </h3>
                          <p className="text-text-secondary text-sm mb-2" data-testid={`text-lesson-description-${lesson.id}`}>
                            {lesson.description}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-text-secondary">
                            <span data-testid={`text-lesson-duration-${lesson.id}`}>
                              {lesson.estimatedMinutes} min
                            </span>
                            <span data-testid={`text-lesson-difficulty-${lesson.id}`}>
                              Level {lesson.difficulty}
                            </span>
                            <span data-testid={`text-lesson-words-${lesson.id}`}>
                              {Array.isArray(lesson.wordIds) ? lesson.wordIds.length : 0} words
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-text-primary mb-1" data-testid={`text-lesson-progress-${lesson.id}`}>
                            {completionPercentage}%
                          </div>
                          <Button 
                            className={completionPercentage > 0 ? "bg-primary hover:bg-primary/90" : "bg-secondary hover:bg-secondary/90"}
                            data-testid={`button-start-lesson-${lesson.id}`}
                          >
                            {completionPercentage > 0 ? "Continue" : "Start"}
                          </Button>
                        </div>
                      </div>
                      {completionPercentage > 0 && (
                        <Progress value={completionPercentage} className="h-2" />
                      )}
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </section>

        {/* Vocabulary Practice */}
        <section className="px-4 py-6" data-testid="vocabulary-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Vocabulary Practice</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vocabLoading ? (
              <div className="text-text-secondary">Loading vocabulary...</div>
            ) : wordsWithProgress.length === 0 ? (
              <div className="text-text-secondary text-center py-8 col-span-full">
                No vocabulary words available
              </div>
            ) : (
              wordsWithProgress.map((word) => (
                <VocabularyCard 
                  key={word.id} 
                  word={word}
                  showPracticeButton={true}
                  data-testid={`vocabulary-card-${word.id}`}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
