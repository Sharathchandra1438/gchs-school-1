import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Route as rootRoute } from "./routes/__root";
import { Route as aboutRoute } from "./routes/about";
import { Route as academicsRoute } from "./routes/academics";
import { Route as admissionsRoute } from "./routes/admissions";
import { Route as contactRoute } from "./routes/contact";
import { Route as galleryRoute } from "./routes/gallery";
import { Route as indexRoute } from "./routes/index";
import { Route as infrastructureRoute } from "./routes/infrastructure";

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  infrastructureRoute,
  galleryRoute,
  academicsRoute,
  admissionsRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
