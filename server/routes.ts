import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertMedicationSchema, 
  insertMedicationLogSchema,
  insertVocabularyWordSchema,
  insertUserVocabularyProgressSchema,
  insertLessonSchema,
  insertUserLessonProgressSchema,
  insertStudySessionSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // User routes
  app.get("/api/user", async (req, res) => {
    try {
      // For demo, return default user
      const user = await storage.getUser("default-user");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // Medication routes
  app.get("/api/medications", async (req, res) => {
    try {
      const medications = await storage.getUserMedications("default-user");
      res.json(medications);
    } catch (error) {
      res.status(500).json({ message: "Failed to get medications" });
    }
  });

  app.post("/api/medications", async (req, res) => {
    try {
      const medicationData = insertMedicationSchema.parse({
        ...req.body,
        userId: "default-user"
      });
      const medication = await storage.createMedication(medicationData);
      res.status(201).json(medication);
    } catch (error) {
      res.status(400).json({ message: "Invalid medication data" });
    }
  });

  app.put("/api/medications/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const medication = await storage.updateMedication(id, req.body);
      if (!medication) {
        return res.status(404).json({ message: "Medication not found" });
      }
      res.json(medication);
    } catch (error) {
      res.status(500).json({ message: "Failed to update medication" });
    }
  });

  app.delete("/api/medications/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteMedication(id);
      if (!success) {
        return res.status(404).json({ message: "Medication not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete medication" });
    }
  });

  // Medication log routes
  app.get("/api/medication-logs", async (req, res) => {
    try {
      const { date } = req.query;
      const dateFilter = date ? new Date(date as string) : undefined;
      const logs = await storage.getUserMedicationLogs("default-user", dateFilter);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get medication logs" });
    }
  });

  app.post("/api/medication-logs", async (req, res) => {
    try {
      const logData = insertMedicationLogSchema.parse({
        ...req.body,
        userId: "default-user"
      });
      const log = await storage.createMedicationLog(logData);
      res.status(201).json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid log data" });
    }
  });

  app.put("/api/medication-logs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const log = await storage.updateMedicationLog(id, req.body);
      if (!log) {
        return res.status(404).json({ message: "Log not found" });
      }
      res.json(log);
    } catch (error) {
      res.status(500).json({ message: "Failed to update log" });
    }
  });

  // Vocabulary routes
  app.get("/api/vocabulary", async (req, res) => {
    try {
      const { category } = req.query;
      const words = await storage.getVocabularyWords(category as string);
      res.json(words);
    } catch (error) {
      res.status(500).json({ message: "Failed to get vocabulary" });
    }
  });

  app.post("/api/vocabulary", async (req, res) => {
    try {
      const wordData = insertVocabularyWordSchema.parse(req.body);
      const word = await storage.createVocabularyWord(wordData);
      res.status(201).json(word);
    } catch (error) {
      res.status(400).json({ message: "Invalid word data" });
    }
  });

  // User vocabulary progress routes
  app.get("/api/vocabulary-progress", async (req, res) => {
    try {
      const { wordId } = req.query;
      const progress = await storage.getUserVocabularyProgress("default-user", wordId as string);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to get vocabulary progress" });
    }
  });

  app.post("/api/vocabulary-progress", async (req, res) => {
    try {
      const progressData = insertUserVocabularyProgressSchema.parse({
        ...req.body,
        userId: "default-user"
      });
      const progress = await storage.createOrUpdateVocabularyProgress(progressData);
      res.status(201).json(progress);
    } catch (error) {
      res.status(400).json({ message: "Invalid progress data" });
    }
  });

  // Lesson routes
  app.get("/api/lessons", async (req, res) => {
    try {
      const { category } = req.query;
      const lessons = await storage.getLessons(category as string);
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ message: "Failed to get lessons" });
    }
  });

  app.get("/api/lessons/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const lesson = await storage.getLesson(id);
      if (!lesson) {
        return res.status(404).json({ message: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      res.status(500).json({ message: "Failed to get lesson" });
    }
  });

  app.post("/api/lessons", async (req, res) => {
    try {
      const lessonData = insertLessonSchema.parse(req.body);
      const lesson = await storage.createLesson(lessonData);
      res.status(201).json(lesson);
    } catch (error) {
      res.status(400).json({ message: "Invalid lesson data" });
    }
  });

  // User lesson progress routes
  app.get("/api/lesson-progress", async (req, res) => {
    try {
      const { lessonId } = req.query;
      const progress = await storage.getUserLessonProgress("default-user", lessonId as string);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to get lesson progress" });
    }
  });

  app.post("/api/lesson-progress", async (req, res) => {
    try {
      const progressData = insertUserLessonProgressSchema.parse({
        ...req.body,
        userId: "default-user"
      });
      const progress = await storage.createOrUpdateLessonProgress(progressData);
      res.status(201).json(progress);
    } catch (error) {
      res.status(400).json({ message: "Invalid progress data" });
    }
  });

  // Study session routes
  app.get("/api/study-sessions", async (req, res) => {
    try {
      const sessions = await storage.getUserStudySessions("default-user");
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to get study sessions" });
    }
  });

  app.post("/api/study-sessions", async (req, res) => {
    try {
      const sessionData = insertStudySessionSchema.parse({
        ...req.body,
        userId: "default-user"
      });
      const session = await storage.createStudySession(sessionData);
      res.status(201).json(session);
    } catch (error) {
      res.status(400).json({ message: "Invalid session data" });
    }
  });

  // Dashboard stats route
  app.get("/api/dashboard-stats", async (req, res) => {
    try {
      const today = new Date();
      const medications = await storage.getUserMedications("default-user");
      const todayLogs = await storage.getUserMedicationLogs("default-user", today);
      const vocabularyProgress = await storage.getUserVocabularyProgress("default-user");
      const studySessions = await storage.getUserStudySessions("default-user");

      // Calculate stats
      const totalMedications = medications.length;
      const takenMedications = todayLogs.filter(log => log.status === "taken").length;
      const wordsLearned = vocabularyProgress.filter(p => p.masteryLevel >= 3).length;
      
      // Calculate study streak (simplified)
      const recentSessions = studySessions.filter(session => {
        const sessionDate = new Date(session.createdAt!);
        const daysDiff = Math.floor((today.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysDiff <= 7;
      });
      const studyStreak = Math.min(recentSessions.length, 7);

      // Upcoming reminders (next 2 hours)
      const upcomingReminders = medications.reduce((count, med) => {
        const times = Array.isArray(med.times) ? med.times : [];
        return count + times.filter(time => {
          const [hours, minutes] = time.split(':').map(Number);
          const medicationTime = new Date(today);
          medicationTime.setHours(hours, minutes, 0, 0);
          const now = new Date();
          const twoHoursFromNow = new Date(now.getTime() + 2 * 60 * 60 * 1000);
          return medicationTime >= now && medicationTime <= twoHoursFromNow;
        }).length;
      }, 0);

      res.json({
        wordsLearned,
        medicationsTaken: `${takenMedications}/${totalMedications}`,
        studyStreak,
        upcomingReminders
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get dashboard stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
