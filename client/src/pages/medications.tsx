import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import TopAppBar from "@/components/top-app-bar";
import MedicationCard from "@/components/medication-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMedicationSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Plus, PillBottle, Clock, Calendar, TrendingUp } from "lucide-react";
import type { z } from "zod";

type MedicationFormData = z.infer<typeof insertMedicationSchema>;

export default function Medications() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: medications, isLoading: medsLoading } = useQuery({
    queryKey: ["/api/medications"],
  });

  const { data: medicationLogs } = useQuery({
    queryKey: ["/api/medication-logs"],
  });

  const form = useForm<MedicationFormData>({
    resolver: zodResolver(insertMedicationSchema.omit({ userId: true })),
    defaultValues: {
      name: "",
      dosage: "",
      frequency: "daily",
      times: [],
      notes: "",
      isActive: true,
    },
  });

  const createMedicationMutation = useMutation({
    mutationFn: async (data: Omit<MedicationFormData, "userId">) => {
      const response = await apiRequest("POST", "/api/medications", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medications"] });
      toast({
        title: "Medication added",
        description: "Your medication has been added successfully.",
      });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add medication. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: Omit<MedicationFormData, "userId">) => {
    // Parse times from comma-separated string
    const timesArray = typeof data.times === "string" 
      ? data.times.split(",").map(t => t.trim()).filter(t => t)
      : data.times;
    
    createMedicationMutation.mutate({
      ...data,
      times: timesArray,
    });
  };

  // Calculate adherence stats
  const totalLogs = medicationLogs?.length || 0;
  const takenLogs = medicationLogs?.filter(log => log.status === "taken").length || 0;
  const adherenceRate = totalLogs > 0 ? Math.round((takenLogs / totalLogs) * 100) : 0;

  // Get today's medications
  const activeMedications = medications?.filter(med => med.isActive) || [];

  return (
    <div className="min-h-screen flex flex-col bg-background-main">
      <TopAppBar />
      
      <main className="flex-1 pb-20">
        {/* Header */}
        <section className="px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-text-primary mb-2" data-testid="page-title">
                Medications
              </h2>
              <p className="text-text-secondary" data-testid="page-subtitle">
                Manage your medication schedule and track adherence
              </p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90" data-testid="button-add-medication">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Medication
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Medication</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Medication Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Lisinopril" {...field} data-testid="input-medication-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="dosage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dosage</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 10mg" {...field} data-testid="input-medication-dosage" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="frequency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Frequency</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-medication-frequency">
                                <SelectValue placeholder="Select frequency" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="daily">Daily</SelectItem>
                              <SelectItem value="twice_daily">Twice Daily</SelectItem>
                              <SelectItem value="three_times_daily">Three Times Daily</SelectItem>
                              <SelectItem value="weekly">Weekly</SelectItem>
                              <SelectItem value="as_needed">As Needed</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="times"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Times (comma-separated)</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., 08:00, 20:00" 
                              value={Array.isArray(field.value) ? field.value.join(", ") : field.value}
                              onChange={(e) => field.onChange(e.target.value)}
                              data-testid="input-medication-times"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes (optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="e.g., Take with food" 
                              {...field} 
                              data-testid="textarea-medication-notes"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex justify-end space-x-2">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsDialogOpen(false)}
                        data-testid="button-cancel-medication"
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={createMedicationMutation.isPending}
                        data-testid="button-save-medication"
                      >
                        {createMedicationMutation.isPending ? "Adding..." : "Add Medication"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="card-shadow" data-testid="stat-active-medications">
              <CardContent className="p-4 text-center">
                <PillBottle className="text-primary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">
                  {activeMedications.length}
                </div>
                <p className="text-sm text-text-secondary">Active Medications</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-adherence-rate">
              <CardContent className="p-4 text-center">
                <TrendingUp className="text-secondary h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">{adherenceRate}%</div>
                <p className="text-sm text-text-secondary">Adherence Rate</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-doses-taken">
              <CardContent className="p-4 text-center">
                <Clock className="text-accent h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">{takenLogs}</div>
                <p className="text-sm text-text-secondary">Doses Taken</p>
              </CardContent>
            </Card>

            <Card className="card-shadow" data-testid="stat-next-dose">
              <CardContent className="p-4 text-center">
                <Calendar className="text-purple-600 h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">2:30 PM</div>
                <p className="text-sm text-text-secondary">Next Dose</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Today's Schedule */}
        <section className="px-4 py-6 bg-surface" data-testid="todays-schedule-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Today's Schedule</h2>
          
          <div className="space-y-4 mb-8">
            {medsLoading ? (
              <div className="text-text-secondary">Loading medications...</div>
            ) : activeMedications.length === 0 ? (
              <Card className="card-shadow" data-testid="empty-medications-card">
                <CardContent className="p-8 text-center">
                  <PillBottle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-text-primary mb-2">No medications yet</h3>
                  <p className="text-text-secondary mb-4">
                    Add your first medication to start tracking your schedule
                  </p>
                  <Button 
                    onClick={() => setIsDialogOpen(true)}
                    className="bg-primary hover:bg-primary/90"
                    data-testid="button-add-first-medication"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Medication
                  </Button>
                </CardContent>
              </Card>
            ) : (
              activeMedications.map((medication) => (
                <MedicationCard 
                  key={medication.id} 
                  medication={medication}
                  showActions={true}
                  data-testid={`medication-card-${medication.id}`}
                />
              ))
            )}
          </div>
        </section>

        {/* All Medications */}
        <section className="px-4 py-6" data-testid="all-medications-section">
          <h2 className="text-xl font-semibold text-text-primary mb-6">All Medications</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeMedications.map((medication) => (
              <Card key={medication.id} className="card-shadow" data-testid={`medication-detail-card-${medication.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg" data-testid={`text-medication-name-${medication.id}`}>
                      {medication.name}
                    </CardTitle>
                    <Badge variant="secondary" data-testid={`badge-medication-frequency-${medication.id}`}>
                      {medication.frequency.replace("_", " ")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-text-secondary">Dosage:</span>
                      <span className="text-sm font-medium" data-testid={`text-medication-dosage-${medication.id}`}>
                        {medication.dosage}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-text-secondary">Times:</span>
                      <span className="text-sm font-medium" data-testid={`text-medication-times-${medication.id}`}>
                        {Array.isArray(medication.times) ? medication.times.join(", ") : medication.times}
                      </span>
                    </div>
                    {medication.notes && (
                      <div className="pt-2">
                        <span className="text-sm text-text-secondary">Notes:</span>
                        <p className="text-sm mt-1" data-testid={`text-medication-notes-${medication.id}`}>
                          {medication.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
