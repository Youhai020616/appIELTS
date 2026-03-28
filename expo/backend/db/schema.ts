import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql, relations } from "drizzle-orm";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(), // UUID or similar
  name: text("name").notNull(),
  level: text("level").notNull().default("B1"),
  targetBand: real("target_band").notNull().default(7.0),
  examDate: text("exam_date"),
  dailyMinutes: integer("daily_minutes").notNull().default(30),
  weakSkills: text("weak_skills"), // JSON string or comma-separated
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const bandScores = sqliteTable("band_scores", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  listening: real("listening").notNull().default(0),
  reading: real("reading").notNull().default(0),
  writing: real("writing").notNull().default(0),
  speaking: real("speaking").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const practiceRecords = sqliteTable("practice_records", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  skillType: text("skill_type").notNull(), // listening, reading, writing, speaking
  date: text("date").notNull(), // ISO date string
  duration: integer("duration").notNull(), // minutes
  score: real("score"), // optional band score for this session
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
    bandScores: one(bandScores, {
        fields: [users.id],
        references: [bandScores.userId],
    }),
    practiceRecords: many(practiceRecords),
}));

export const bandScoresRelations = relations(bandScores, ({ one }) => ({
    user: one(users, {
        fields: [bandScores.userId],
        references: [users.id],
    }),
}));

export const practiceRecordsRelations = relations(practiceRecords, ({ one }) => ({
    user: one(users, {
        fields: [practiceRecords.userId],
        references: [users.id],
    }),
}));
