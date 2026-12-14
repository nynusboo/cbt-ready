import {
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from "@tanstack/react-router";
import { Toaster } from "sonner";
import CBTReadyLandingPage from "@/pages/CBTReadyLandingPage";
import CBTReadyTestPage from "@/pages/CBTReadyTestPage";
import GraduationExamListPage from "@/pages/GraduationExamListPage";
import GraduationExamTakePage from "@/pages/GraduationExamTakePage";

const rootRoute = createRootRoute({
	component: () => (
		<>
			<Outlet />
			<Toaster position="bottom-right" richColors closeButton />
		</>
	),
});

const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	component: CBTReadyLandingPage,
});

const cbtRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/cbt",
	component: CBTReadyLandingPage,
});

const cbtTestRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/cbt/test",
	component: CBTReadyTestPage,
});

const testRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/test",
	component: CBTReadyTestPage,
});

const practiceRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/practice",
	component: GraduationExamListPage,
});

const practiceExamRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/practice/$examId",
	component: GraduationExamTakePage,
});

const routeTree = rootRoute.addChildren([
	indexRoute,
	cbtRoute,
	cbtTestRoute,
	testRoute,
	practiceRoute,
	practiceExamRoute,
]);

const router = createRouter({
	routeTree,
	defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

export function App() {
	return <RouterProvider router={router} />;
}

export default App;
