import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import { MainLayout } from '@/app/layouts/main-layout';
import { Main } from '@/pages/main';
import { ViewVideo } from '@/pages/view-video';

const rootRoute = createRootRoute({
    component: MainLayout
})

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <Main />
})

const viewVideoRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/view',
    component: () => <ViewVideo />
})

const routeTree = rootRoute.addChildren([indexRoute, viewVideoRoute])

export const router = createRouter({ routeTree });
