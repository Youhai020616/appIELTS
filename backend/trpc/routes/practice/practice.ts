import { z } from "zod";
import { eq, desc, sql } from "drizzle-orm";
import { publicProcedure, createTRPCRouter } from "../../create-context";
import { practiceRecords } from "../../../db/schema";

export const practiceRouter = createTRPCRouter({
  logSession: publicProcedure
    .input(
      z.object({
        userId: z.string(),
        skillType: z.string(),
        duration: z.number(),
        score: z.number().optional(),
        date: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const id = crypto.randomUUID();
      await ctx.db.insert(practiceRecords).values({
        id,
        userId: input.userId,
        skillType: input.skillType,
        duration: input.duration,
        score: input.score,
        date: input.date || new Date().toISOString(),
      });
      return { id };
    }),

  getHistory: publicProcedure
    .input(
      z.object({
        userId: z.string(),
        limit: z.number().default(10),
      })
    )
    .query(async ({ ctx, input }) => {
      return await ctx.db.query.practiceRecords.findMany({
        where: eq(practiceRecords.userId, input.userId),
        orderBy: desc(practiceRecords.date),
        limit: input.limit,
      });
    }),

  getStats: publicProcedure
    .input(z.object({ userId: z.string() }))
    .query(async ({ ctx, input }) => {
      // Calculate total duration and count per skill
      // SQLite aggregation
      const stats = await ctx.db
        .select({
            skillType: practiceRecords.skillType,
            totalDuration: sql<number>`sum(${practiceRecords.duration})`,
            count: sql<number>`count(*)`,
        })
        .from(practiceRecords)
        .where(eq(practiceRecords.userId, input.userId))
        .groupBy(practiceRecords.skillType);

      return stats;
    }),
});
