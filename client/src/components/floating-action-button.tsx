import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function FloatingActionButton() {
  const { toast } = useToast();

  const quickLogMutation = useMutation({
    mutationFn: async () => {
      // Create a quick medication log entry
      const now = new Date();
      const logData = {
        medicationId: "quick-log", // This would be selected from a dialog in a real app
        scheduledTime: now.toISOString(),
        takenTime: now.toISOString(),
        status: "taken",
        notes: "Quick logged via FAB",
      };
      
      const response = await apiRequest("POST", "/api/medication-logs", logData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medication-logs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard-stats"] });
      toast({
        title: "Medication logged",
        description: "Your medication has been marked as taken.",
      });
    },
    onError: () => {
      toast({
        title: "Quick Action",
        description: "Add your medications first to use quick logging.",
        variant: "destructive",
      });
    },
  });

  const handleQuickLog = () => {
    quickLogMutation.mutate();
  };

  return (
    <Button
      className="fixed bottom-20 right-4 w-14 h-14 bg-accent hover:bg-accent/90 text-white rounded-full shadow-lg floating-action-btn z-30 p-0"
      onClick={handleQuickLog}
      disabled={quickLogMutation.isPending}
      data-testid="floating-action-button"
    >
      <Plus className="h-6 w-6" />
    </Button>
  );
}
