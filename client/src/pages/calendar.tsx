import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import TopAppBar from "@/components/top-app-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, PillBottle, GraduationCap } from "lucide-react";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"week" | "month">("week");

  const { data: medications } = useQuery({
    queryKey: ["/api/medications"],
  });

  const { data: lessons } = useQuery({
    queryKey: ["/api/lessons"],
  });

  const { data: lessonProgress } = useQuery({
    queryKey: ["/api/lesson-progress"],
  });

  // Generate week dates
  const getWeekDates = (date: Date) => {
    const week = [];
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // Adjust to start on Monday
    startOfWeek.setDate(diff);

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const weekDates = getWeekDates(currentDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Navigation functions
  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    if (viewMode === "week") {
      newDate.setDate(currentDate.getDate() - 7);
    } else {
      newDate.setMonth(currentDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };

  const navigateNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === "week") {
      newDate.setDate(currentDate.getDate() + 7);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  // Generate events for the week
  const generateWeekEvents = () => {
    const events: Array<{
      id: string;
      title: string;
      time: string;
      type: "medication" | "learning";
      status: "completed" | "scheduled" | "due_soon";
      description?: string;
    }> = [];

    // Add medication events
    medications?.forEach(med => {
      if (med.isActive && Array.isArray(med.times)) {
        med.times.forEach(time => {
          events.push({
            id: `med-${med.id}-${time}`,
            title: `${med.name}`,
            time: `${time} - ${med.dosage}`,
            type: "medication",
            status: Math.random() > 0.3 ? "completed" : "scheduled",
            description: med.notes || "",
          });
        });
      }
    });

    // Add learning events
    lessons?.forEach(lesson => {
      const progress = lessonProgress?.find(p => p.lessonId === lesson.id);
      if (!progress?.isCompleted) {
        events.push({
          id: `lesson-${lesson.id}`,
          title: lesson.title,
          time: "10:00 AM - Practice session",
          type: "learning",
          status: "scheduled",
          description: lesson.description,
        });
      }
    });

    return events;
  };

  const weekEvents = generateWeekEvents();

  const formatDateRange = () => {
    if (viewMode === "week") {
      const start = weekDates[0];
      const end = weekDates[6];
      return `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${end.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
    } else {
      return currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    }
  };

  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="min-h-screen flex flex-col bg-background-main">
      <TopAppBar />
      
      <main className="flex-1 pb-20">
        {/* Header */}
        <section className="px-4 py-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-text-primary mb-2" data-testid="page-title">
              Calendar
            </h2>
            <p className="text-text-secondary" data-testid="page-subtitle">
              View your medication and learning schedule
            </p>
          </div>

          {/* View Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex space-x-2">
              <Button
                variant={viewMode === "week" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("week")}
                data-testid="button-week-view"
              >
                Week
              </Button>
              <Button
                variant={viewMode === "month" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("month")}
                data-testid="button-month-view"
              >
                Month
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mb-6">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={navigatePrevious}
              data-testid="button-previous-period"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="font-medium text-text-primary" data-testid="text-date-range">
              {formatDateRange()}
            </h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={navigateNext}
              data-testid="button-next-period"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* Week Calendar */}
        {viewMode === "week" && (
          <section className="px-4 py-6 bg-surface" data-testid="week-calendar-section">
            <Card className="card-shadow overflow-hidden">
              {/* Days Header */}
              <div className="grid grid-cols-7 bg-gray-50">
                {weekDates.map((date, index) => {
                  const isToday = date.getTime() === today.getTime();
                  return (
                    <div key={index} className="p-3 text-center" data-testid={`day-header-${index}`}>
                      <div className="text-xs font-medium text-text-secondary mb-1">
                        {dayNames[index]}
                      </div>
                      <div className={`w-8 h-8 mx-auto flex items-center justify-center text-sm font-medium rounded-full ${
                        isToday 
                          ? "bg-primary text-white" 
                          : "text-text-primary"
                      }`}>
                        {date.getDate()}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Events */}
              <CardContent className="p-4 space-y-3">
                {weekEvents.length === 0 ? (
                  <div className="text-center py-8 text-text-secondary" data-testid="empty-events-message">
                    <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>No events scheduled for this week</p>
                  </div>
                ) : (
                  weekEvents.map((event) => (
                    <div 
                      key={event.id} 
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${
                        event.type === "medication" 
                          ? event.status === "completed"
                            ? "bg-secondary/5 border-secondary/20"
                            : "bg-accent/5 border-accent/20"
                          : "bg-primary/5 border-primary/20"
                      }`}
                      data-testid={`event-${event.id}`}
                    >
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                        event.type === "medication" 
                          ? event.status === "completed"
                            ? "bg-secondary"
                            : "bg-accent animate-pulse"
                          : "bg-primary"
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {event.type === "medication" ? (
                            <PillBottle className="h-4 w-4 text-secondary" />
                          ) : (
                            <GraduationCap className="h-4 w-4 text-primary" />
                          )}
                          <h4 className="font-medium text-text-primary" data-testid={`text-event-title-${event.id}`}>
                            {event.title}
                          </h4>
                        </div>
                        <p className="text-sm text-text-secondary" data-testid={`text-event-time-${event.id}`}>
                          {event.time}
                        </p>
                        {event.description && (
                          <p className="text-xs text-text-secondary mt-1" data-testid={`text-event-description-${event.id}`}>
                            {event.description}
                          </p>
                        )}
                      </div>
                      <Badge 
                        variant={event.status === "completed" ? "default" : "secondary"}
                        className={
                          event.status === "completed" 
                            ? "bg-secondary text-white" 
                            : event.status === "due_soon"
                            ? "bg-accent text-white"
                            : "bg-primary text-white"
                        }
                        data-testid={`badge-event-status-${event.id}`}
                      >
                        {event.status === "completed" ? "Completed" : 
                         event.status === "due_soon" ? "Due Soon" : "Scheduled"}
                      </Badge>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </section>
        )}

        {/* Month Calendar */}
        {viewMode === "month" && (
          <section className="px-4 py-6 bg-surface" data-testid="month-calendar-section">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-center">Month View</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center text-text-secondary">
                <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>Month view coming soon</p>
                <p className="text-sm mt-2">Switch to week view to see your schedule</p>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Quick Stats */}
        <section className="px-4 py-6" data-testid="quick-stats-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">This Week's Summary</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="card-shadow" data-testid="stat-medication-events">
              <CardContent className="p-4 text-center">
                <PillBottle className="text-secondary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {weekEvents.filter(e => e.type === "medication").length}
                </div>
                <p className="text-sm text-text-secondary">Medication Events</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-learning-sessions">
              <CardContent className="p-4 text-center">
                <GraduationCap className="text-primary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {weekEvents.filter(e => e.type === "learning").length}
                </div>
                <p className="text-sm text-text-secondary">Learning Sessions</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-completed-events">
              <CardContent className="p-4 text-center">
                <Clock className="text-accent h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {weekEvents.filter(e => e.status === "completed").length}
                </div>
                <p className="text-sm text-text-secondary">Completed</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
