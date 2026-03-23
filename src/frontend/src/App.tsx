import { Toaster } from "@/components/ui/sonner";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Game from "./pages/Game";
import Landing from "./pages/Landing";
import Leaderboard from "./pages/Leaderboard";
import Ranks from "./pages/Ranks";
import TopUp from "./pages/TopUp";

const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Landing,
});

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/game",
  component: Game,
});

const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/leaderboard",
  component: Leaderboard,
});

const ranksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ranks",
  component: Ranks,
});

const topupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/topup",
  component: TopUp,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  gameRoute,
  leaderboardRoute,
  ranksRoute,
  topupRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <Toaster />
      <RouterProvider router={router} />
    </>
  );
}
