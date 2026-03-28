import { createTRPCRouter } from "./create-context";
import { userRouter } from "./routes/user/user";
import { practiceRouter } from "./routes/practice/practice";
import hiRoute from "./routes/example/hi/route";

export const appRouter = createTRPCRouter({
  example: createTRPCRouter({
    hi: hiRoute,
  }),
  user: userRouter,
  practice: practiceRouter,
});

export type AppRouter = typeof appRouter;
