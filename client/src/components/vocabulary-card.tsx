import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Play } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { VocabularyWord } from "@shared/schema";

interface VocabularyCardProps {
  word: VocabularyWord & {
    masteryLevel?: number;
    masteryPercentage?: number;
  };
  showPracticeButton?: boolean;
  "data-testid"?: string;
}

export default function VocabularyCard({ 
  word, 
  showPracticeButton = false,
  "data-testid": testId 
}: VocabularyCardProps) {
  const { toast } = useToast();

  const practiceWordMutation = useMutation({
    mutationFn: async () => {
      const progressData = {
        wordId: word.id,
        masteryLevel: Math.min((word.masteryLevel || 0) + 1, 5),
        correctAnswers: (word.masteryLevel || 0) + 1,
        totalAttempts: (word.masteryLevel || 0) + 1,
      };
      
      const response = await apiRequest("POST", "/api/vocabulary-progress", progressData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vocabulary-progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard-stats"] });
      toast({
        title: "Great job!",
        description: `You practiced "${word.spanish}". Keep it up!`,
      });
    },
    onError: () => {
      toast({
        title: "Practice session",
        description: "Could not save practice progress.",
        variant: "destructive",
      });
    },
  });

  const playPronunciation = () => {
    // Use Web Speech API for pronunciation
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word.spanish);
      utterance.lang = 'es-ES'; // Spanish
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    } else {
      toast({
        title: "Audio not available",
        description: "Your browser doesn't support speech synthesis.",
        variant: "destructive",
      });
    }
  };

  const handlePractice = () => {
    practiceWordMutation.mutate();
  };

  const getMasteryDisplay = () => {
    const level = word.masteryLevel || 0;
    const dots = Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className={`w-2 h-2 rounded-full ${
          i < level ? "bg-secondary" : "bg-gray-200"
        }`}
      />
    ));
    
    return {
      dots,
      percentage: word.masteryPercentage || 0,
      text: `${word.masteryPercentage || 0}% mastered`
    };
  };

  const mastery = getMasteryDisplay();

  return (
    <Card 
      className="bg-surface rounded-lg border border-gray-100 hover:shadow-md transition-all cursor-pointer"
      data-testid={testId}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg font-semibold text-text-primary" data-testid="text-spanish-word">
            {word.spanish}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="w-8 h-8 bg-gray-100 rounded-full p-0 hover:bg-gray-200 transition-colors"
            onClick={playPronunciation}
            data-testid="button-play-pronunciation"
          >
            <Volume2 className="h-4 w-4 text-text-secondary" />
          </Button>
        </div>
        
        <p className="text-text-secondary mb-2" data-testid="text-english-translation">
          {word.english}
        </p>
        
        {word.pronunciation && (
          <p className="text-xs text-text-secondary mb-2" data-testid="text-pronunciation">
            /{word.pronunciation}/
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1" data-testid="mastery-dots">
              {mastery.dots}
            </div>
            <span className="text-xs text-text-secondary" data-testid="text-mastery-percentage">
              {mastery.text}
            </span>
          </div>
          
          {showPracticeButton && (
            <Button
              size="sm"
              variant="outline"
              className="text-xs"
              onClick={handlePractice}
              disabled={practiceWordMutation.isPending}
              data-testid="button-practice-word"
            >
              <Play className="h-3 w-3 mr-1" />
              Practice
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
