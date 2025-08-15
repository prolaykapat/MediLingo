import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Check, AlertTriangle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Medication } from "@shared/schema";

interface MedicationCardProps {
  medication: Medication;
  showActions?: boolean;
  "data-testid"?: string;
}

export default function MedicationCard({ 
  medication, 
  showActions = false,
  "data-testid": testId 
}: MedicationCardProps) {
  const { toast } = useToast();

  const logMedicationMutation = useMutation({
    mutationFn: async (status: "taken" | "missed" | "skipped") => {
      const now = new Date();
      const logData = {
        medicationId: medication.id,
        scheduledTime: now.toISOString(),
        takenTime: status === "taken" ? now.toISOString() : undefined,
        status,
        notes: `Logged via medication card`,
      };
      
      const response = await apiRequest("POST", "/api/medication-logs", logData);
      return response.json();
    },
    onSuccess: (_, status) => {
      queryClient.invalidateQueries({ queryKey: ["/api/medication-logs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard-stats"] });
      toast({
        title: `Medication ${status}`,
        description: `${medication.name} has been marked as ${status}.`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to log medication. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Determine status based on current time and medication schedule
  const getCurrentStatus = () => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    if (Array.isArray(medication.times) && medication.times.length > 0) {
      const nextTime = medication.times.find(time => time > currentTime) || medication.times[0];
      const isUpcoming = nextTime === medication.times.find(time => time > currentTime);
      
      if (isUpcoming) {
        const [hours, minutes] = nextTime.split(':').map(Number);
        const medicationTime = new Date();
        medicationTime.setHours(hours, minutes, 0, 0);
        const timeDiff = medicationTime.getTime() - now.getTime();
        
        if (timeDiff <= 15 * 60 * 1000 && timeDiff > 0) { // Within 15 minutes
          return { status: "due_soon", time: nextTime, isPending: true };
        }
      }
    }
    
    return { status: "scheduled", time: "Next dose scheduled", isPending: false };
  };

  const statusInfo = getCurrentStatus();

  const getStatusDisplay = () => {
    switch (statusInfo.status) {
      case "due_soon":
        return {
          badge: "Due Soon",
          badgeClass: "bg-accent text-white",
          icon: <AlertTriangle className="w-3 h-3 text-accent animate-pulse" />,
          containerClass: "bg-accent/5 border border-accent/20"
        };
      case "taken":
        return {
          badge: "Taken",
          badgeClass: "bg-secondary text-white",
          icon: <div className="w-3 h-3 bg-secondary rounded-full" />,
          containerClass: "bg-gray-50"
        };
      default:
        return {
          badge: "Pending",
          badgeClass: "bg-gray-300 text-white",
          icon: <div className="w-3 h-3 bg-gray-300 rounded-full" />,
          containerClass: "bg-gray-50"
        };
    }
  };

  const display = getStatusDisplay();

  return (
    <Card 
      className={`${display.containerClass} transition-all hover:shadow-md`}
      data-testid={testId}
    >
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          {display.icon}
          
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-text-primary" data-testid={`text-medication-name`}>
                {medication.name} {medication.dosage}
              </h4>
              <span className="text-sm text-text-secondary" data-testid={`text-medication-time`}>
                {Array.isArray(medication.times) && medication.times.length > 0 
                  ? medication.times.join(", ") 
                  : "No schedule"}
              </span>
            </div>
            {medication.notes && (
              <p className="text-sm text-text-secondary" data-testid={`text-medication-notes`}>
                {medication.notes}
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {showActions && statusInfo.isPending ? (
              <Button
                size="sm"
                className="bg-accent hover:bg-accent/90 text-white"
                onClick={() => logMedicationMutation.mutate("taken")}
                disabled={logMedicationMutation.isPending}
                data-testid={`button-take-medication`}
              >
                <Check className="h-4 w-4 mr-1" />
                Take
              </Button>
            ) : (
              <Badge 
                className={display.badgeClass}
                data-testid={`badge-medication-status`}
              >
                {display.badge}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
