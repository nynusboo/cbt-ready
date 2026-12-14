import {
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from "@tanstack/react-router";
import { lazy, Suspense, type ComponentType } from "react";
import { Toaster } from "sonner";

const CBTReadyLandingPage = lazy(
	() => import("@/pages/CBTReadyLandingPage"),
);
const CBTReadyTestPage = lazy(() => import("@/pages/CBTReadyTestPage"));
const GraduationExamListPage = lazy(
	() => import("@/pages/GraduationExamListPage"),
);
const GraduationExamTakePage = lazy(
	() => import("@/pages/GraduationExamTakePage"),
);

function PageLoader() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div
				aria-label="Đang tải trang"
				className="size-7 animate-spin rounded-full border-2 border-primary border-t-transparent"
			/>
		</div>
	);
}

function withPageSuspense(Component: ComponentType) {
	return function LazyPageRoute() {
		return (
			<Suspense fallback={<PageLoader />}>
				<Component />
			</Suspense>
		);
	};
}

const LandingRouteComponent = withPageSuspense(CBTReadyLandingPage);
const TestRouteComponent = withPageSuspense(CBTReadyTestPage);
const PracticeRouteComponent = withPageSuspense(GraduationExamListPage);
const PracticeExamRouteComponent = withPageSuspense(GraduationExamTakePage);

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
	component: LandingRouteComponent,
});

const cbtRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/cbt",
	component: LandingRouteComponent,
});

const cbtTestRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/cbt/test",
	component: TestRouteComponent,
});

const testRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/test",
	component: TestRouteComponent,
});

const practiceRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/practice",
	component: PracticeRouteComponent,
});

const practiceExamRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/practice/$examId",
	component: PracticeExamRouteComponent,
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
