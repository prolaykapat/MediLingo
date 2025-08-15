import { 
  type User, 
  type InsertUser,
  type Medication,
  type InsertMedication,
  type MedicationLog,
  type InsertMedicationLog,
  type VocabularyWord,
  type InsertVocabularyWord,
  type UserVocabularyProgress,
  type InsertUserVocabularyProgress,
  type Lesson,
  type InsertLesson,
  type UserLessonProgress,
  type InsertUserLessonProgress,
  type StudySession,
  type InsertStudySession
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Medications
  getMedication(id: string): Promise<Medication | undefined>;
  getUserMedications(userId: string): Promise<Medication[]>;
  createMedication(medication: InsertMedication): Promise<Medication>;
  updateMedication(id: string, medication: Partial<Medication>): Promise<Medication | undefined>;
  deleteMedication(id: string): Promise<boolean>;

  // Medication Logs
  getMedicationLog(id: string): Promise<MedicationLog | undefined>;
  getUserMedicationLogs(userId: string, date?: Date): Promise<MedicationLog[]>;
  getMedicationLogs(medicationId: string): Promise<MedicationLog[]>;
  createMedicationLog(log: InsertMedicationLog): Promise<MedicationLog>;
  updateMedicationLog(id: string, log: Partial<MedicationLog>): Promise<MedicationLog | undefined>;

  // Vocabulary
  getVocabularyWord(id: string): Promise<VocabularyWord | undefined>;
  getVocabularyWords(category?: string): Promise<VocabularyWord[]>;
  createVocabularyWord(word: InsertVocabularyWord): Promise<VocabularyWord>;

  // User Vocabulary Progress
  getUserVocabularyProgress(userId: string, wordId?: string): Promise<UserVocabularyProgress[]>;
  createOrUpdateVocabularyProgress(progress: InsertUserVocabularyProgress): Promise<UserVocabularyProgress>;

  // Lessons
  getLesson(id: string): Promise<Lesson | undefined>;
  getLessons(category?: string): Promise<Lesson[]>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;

  // User Lesson Progress
  getUserLessonProgress(userId: string, lessonId?: string): Promise<UserLessonProgress[]>;
  createOrUpdateLessonProgress(progress: InsertUserLessonProgress): Promise<UserLessonProgress>;

  // Study Sessions
  getStudySession(id: string): Promise<StudySession | undefined>;
  getUserStudySessions(userId: string): Promise<StudySession[]>;
  createStudySession(session: InsertStudySession): Promise<StudySession>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private medications: Map<string, Medication> = new Map();
  private medicationLogs: Map<string, MedicationLog> = new Map();
  private vocabularyWords: Map<string, VocabularyWord> = new Map();
  private userVocabularyProgress: Map<string, UserVocabularyProgress> = new Map();
  private lessons: Map<string, Lesson> = new Map();
  private userLessonProgress: Map<string, UserLessonProgress> = new Map();
  private studySessions: Map<string, StudySession> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default user
    const defaultUser: User = {
      id: "default-user",
      username: "alex",
      email: "alex@example.com",
      name: "Alex",
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create default vocabulary words
    const defaultWords: VocabularyWord[] = [
      {
        id: "word-1",
        spanish: "Medicina",
        english: "Medicine",
        pronunciation: "meh-dee-SEE-nah",
        category: "medical",
        difficulty: 1,
        createdAt: new Date(),
      },
      {
        id: "word-2",
        spanish: "Dolor",
        english: "Pain",
        pronunciation: "doh-LOHR",
        category: "medical",
        difficulty: 1,
        createdAt: new Date(),
      },
      {
        id: "word-3",
        spanish: "Píldora",
        english: "Pill",
        pronunciation: "PEEL-doh-rah",
        category: "medical",
        difficulty: 2,
        createdAt: new Date(),
      },
    ];

    defaultWords.forEach(word => this.vocabularyWords.set(word.id, word));

    // Create default medications
    const defaultMedications: Medication[] = [
      {
        id: "med-1",
        userId: defaultUser.id,
        name: "Metformin",
        dosage: "500mg",
        frequency: "twice_daily",
        times: ["08:00", "20:00"],
        notes: "With meals",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "med-2",
        userId: defaultUser.id,
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "daily",
        times: ["14:30"],
        notes: "For blood pressure",
        isActive: true,
        createdAt: new Date(),
      },
    ];

    defaultMedications.forEach(med => this.medications.set(med.id, med));

    // Create default lesson
    const defaultLesson: Lesson = {
      id: "lesson-1",
      title: "Spanish Basics - Medical Terms",
      description: "Learn essential medical vocabulary",
      category: "medical",
      difficulty: 1,
      wordIds: ["word-1", "word-2", "word-3"],
      estimatedMinutes: 15,
      createdAt: new Date(),
    };
    this.lessons.set(defaultLesson.id, defaultLesson);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  // Medications
  async getMedication(id: string): Promise<Medication | undefined> {
    return this.medications.get(id);
  }

  async getUserMedications(userId: string): Promise<Medication[]> {
    return Array.from(this.medications.values()).filter(med => med.userId === userId && med.isActive);
  }

  async createMedication(insertMedication: InsertMedication): Promise<Medication> {
    const id = randomUUID();
    const medication: Medication = { ...insertMedication, id, createdAt: new Date() };
    this.medications.set(id, medication);
    return medication;
  }

  async updateMedication(id: string, updates: Partial<Medication>): Promise<Medication | undefined> {
    const existing = this.medications.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.medications.set(id, updated);
    return updated;
  }

  async deleteMedication(id: string): Promise<boolean> {
    return this.medications.delete(id);
  }

  // Medication Logs
  async getMedicationLog(id: string): Promise<MedicationLog | undefined> {
    return this.medicationLogs.get(id);
  }

  async getUserMedicationLogs(userId: string, date?: Date): Promise<MedicationLog[]> {
    const logs = Array.from(this.medicationLogs.values()).filter(log => log.userId === userId);
    
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      
      return logs.filter(log => 
        log.scheduledTime >= startOfDay && log.scheduledTime <= endOfDay
      );
    }
    
    return logs;
  }

  async getMedicationLogs(medicationId: string): Promise<MedicationLog[]> {
    return Array.from(this.medicationLogs.values()).filter(log => log.medicationId === medicationId);
  }

  async createMedicationLog(insertLog: InsertMedicationLog): Promise<MedicationLog> {
    const id = randomUUID();
    const log: MedicationLog = { ...insertLog, id, createdAt: new Date() };
    this.medicationLogs.set(id, log);
    return log;
  }

  async updateMedicationLog(id: string, updates: Partial<MedicationLog>): Promise<MedicationLog | undefined> {
    const existing = this.medicationLogs.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.medicationLogs.set(id, updated);
    return updated;
  }

  // Vocabulary
  async getVocabularyWord(id: string): Promise<VocabularyWord | undefined> {
    return this.vocabularyWords.get(id);
  }

  async getVocabularyWords(category?: string): Promise<VocabularyWord[]> {
    const words = Array.from(this.vocabularyWords.values());
    return category ? words.filter(word => word.category === category) : words;
  }

  async createVocabularyWord(insertWord: InsertVocabularyWord): Promise<VocabularyWord> {
    const id = randomUUID();
    const word: VocabularyWord = { ...insertWord, id, createdAt: new Date() };
    this.vocabularyWords.set(id, word);
    return word;
  }

  // User Vocabulary Progress
  async getUserVocabularyProgress(userId: string, wordId?: string): Promise<UserVocabularyProgress[]> {
    const progress = Array.from(this.userVocabularyProgress.values()).filter(p => p.userId === userId);
    return wordId ? progress.filter(p => p.wordId === wordId) : progress;
  }

  async createOrUpdateVocabularyProgress(insertProgress: InsertUserVocabularyProgress): Promise<UserVocabularyProgress> {
    const existing = Array.from(this.userVocabularyProgress.values()).find(
      p => p.userId === insertProgress.userId && p.wordId === insertProgress.wordId
    );

    if (existing) {
      const updated = { ...existing, ...insertProgress, lastPracticed: new Date() };
      this.userVocabularyProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: UserVocabularyProgress = { 
        ...insertProgress, 
        id, 
        lastPracticed: new Date(),
        createdAt: new Date() 
      };
      this.userVocabularyProgress.set(id, progress);
      return progress;
    }
  }

  // Lessons
  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async getLessons(category?: string): Promise<Lesson[]> {
    const lessons = Array.from(this.lessons.values());
    return category ? lessons.filter(lesson => lesson.category === category) : lessons;
  }

  async createLesson(insertLesson: InsertLesson): Promise<Lesson> {
    const id = randomUUID();
    const lesson: Lesson = { ...insertLesson, id, createdAt: new Date() };
    this.lessons.set(id, lesson);
    return lesson;
  }

  // User Lesson Progress
  async getUserLessonProgress(userId: string, lessonId?: string): Promise<UserLessonProgress[]> {
    const progress = Array.from(this.userLessonProgress.values()).filter(p => p.userId === userId);
    return lessonId ? progress.filter(p => p.lessonId === lessonId) : progress;
  }

  async createOrUpdateLessonProgress(insertProgress: InsertUserLessonProgress): Promise<UserLessonProgress> {
    const existing = Array.from(this.userLessonProgress.values()).find(
      p => p.userId === insertProgress.userId && p.lessonId === insertProgress.lessonId
    );

    if (existing) {
      const updated = { ...existing, ...insertProgress, lastAccessed: new Date() };
      this.userLessonProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: UserLessonProgress = { 
        ...insertProgress, 
        id, 
        lastAccessed: new Date(),
        createdAt: new Date() 
      };
      this.userLessonProgress.set(id, progress);
      return progress;
    }
  }

  // Study Sessions
  async getStudySession(id: string): Promise<StudySession | undefined> {
    return this.studySessions.get(id);
  }

  async getUserStudySessions(userId: string): Promise<StudySession[]> {
    return Array.from(this.studySessions.values()).filter(session => session.userId === userId);
  }

  async createStudySession(insertSession: InsertStudySession): Promise<StudySession> {
    const id = randomUUID();
    const session: StudySession = { ...insertSession, id, createdAt: new Date() };
    this.studySessions.set(id, session);
    return session;
  }
}

export const storage = new MemStorage();
