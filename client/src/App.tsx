import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Learning from "@/pages/learning";
import Medications from "@/pages/medications";
import Calendar from "@/pages/calendar";
import Progress from "@/pages/progress";
import NotFound from "@/pages/not-found";
import BottomNavigation from "@/components/bottom-navigation";
import FloatingActionButton from "@/components/floating-action-button";

function Router() {
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/learning" component={Learning} />
        <Route path="/medications" component={Medications} />
        <Route path="/calendar" component={Calendar} />
        <Route path="/progress" component={Progress} />
        <Route component={NotFound} />
      </Switch>
      <BottomNavigation />
      <FloatingActionButton />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background-main">
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
