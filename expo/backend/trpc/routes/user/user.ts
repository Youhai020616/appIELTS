import { z } from "zod";
import { eq } from "drizzle-orm";
import { publicProcedure, createTRPCRouter } from "../../create-context";
import { users, bandScores } from "../../../db/schema";

export const userRouter = createTRPCRouter({
  getProfile: publicProcedure
    .input(z.object({ userId: z.string() }))
    .query(async ({ ctx, input }) => {
      const user = await ctx.db.query.users.findFirst({
        where: eq(users.id, input.userId),
        with: {
            // We can add relations here if we define them in schema,
            // but for now we'll fetch bands separately or via a join if needed.
            // Drizzle query API needs relations defined in schema for 'with'.
            // Let's just fetch simple data first.
        }
      });

      const bands = await ctx.db.query.bandScores.findFirst({
        where: eq(bandScores.userId, input.userId),
      });

      return { user, bands };
    }),

  createOrUpdateProfile: publicProcedure
    .input(
      z.object({
        userId: z.string(),
        name: z.string().optional(),
        level: z.string().optional(),
        targetBand: z.number().optional(),
        examDate: z.string().optional().nullable(), // Allow null
        dailyMinutes: z.number().optional(),
        weakSkills: z.array(z.string()).optional(),
        currentBands: z.object({
          listening: z.number(),
          reading: z.number(),
          writing: z.number(),
          speaking: z.number(),
        }).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Upsert User
      const existingUser = await ctx.db.select().from(users).where(eq(users.id, input.userId)).get();

      const userValues = {
        id: input.userId,
        ...(input.name ? { name: input.name } : {}),
        ...(input.level ? { level: input.level } : {}),
        ...(input.targetBand ? { targetBand: input.targetBand } : {}),
        ...(input.examDate !== undefined ? { examDate: input.examDate } : {}),
        ...(input.dailyMinutes ? { dailyMinutes: input.dailyMinutes } : {}),
        ...(input.weakSkills ? { weakSkills: JSON.stringify(input.weakSkills) } : {}),
      };

      // Since we don't have user authentication properly set up yet, we'll just use the ID provided.
      // In a real app, userId should come from the session context (JWT).

      if (existingUser) {
        await ctx.db.update(users).set(userValues).where(eq(users.id, input.userId));
      } else {
        await ctx.db.insert(users).values({
            ...userValues,
            name: userValues.name || "Guest", // Default name
        });
      }

      // Upsert Bands
      if (input.currentBands) {
        const existingBands = await ctx.db.select().from(bandScores).where(eq(bandScores.userId, input.userId)).get();
        const bandValues = {
            id: existingBands ? existingBands.id : crypto.randomUUID(),
            userId: input.userId,
            ...input.currentBands
        };

        if (existingBands) {
             await ctx.db.update(bandScores).set(input.currentBands).where(eq(bandScores.userId, input.userId));
        } else {
             await ctx.db.insert(bandScores).values(bandValues);
        }
      }

      return { success: true };
    }),
});
