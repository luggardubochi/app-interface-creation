import { boolean, integer, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core"
import type { CareerAspirationId, CareerInterestId, LearningLevel } from "@/lib/learnbridge-content"
import type { StudyMaterialKind } from "@/lib/learnbridge-types"

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
})

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
})

export const studentProfiles = pgTable("student_profiles", {
  userId: text("userId").primaryKey(),
  level: text("level").$type<LearningLevel | null>(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const careerPlans = pgTable("career_plans", {
  userId: text("userId").primaryKey(),
  level: text("level").$type<LearningLevel>().notNull(),
  subjects: jsonb("subjects").$type<string[]>().notNull().default([]),
  interests: jsonb("interests").$type<CareerInterestId[]>().notNull().default([]),
  aspirations: jsonb("aspirations").$type<CareerAspirationId[]>().notNull().default([]),
  completedActions: jsonb("completedActions").$type<string[]>().notNull().default([]),
  reflection: text("reflection").notNull().default(""),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const curriculumDocuments = pgTable("curriculum_documents", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  level: text("level").$type<LearningLevel>().notNull(),
  subject: text("subject").notNull(),
  title: text("title").notNull(),
  originalName: text("originalName").notNull(),
  pathname: text("pathname").notNull().unique(),
  contentType: text("contentType").notNull(),
  byteSize: integer("byteSize").notNull(),
  extractedText: text("extractedText").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const studyMaterials = pgTable("study_materials", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  documentId: text("documentId").notNull(),
  kind: text("kind").$type<StudyMaterialKind>().notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})
