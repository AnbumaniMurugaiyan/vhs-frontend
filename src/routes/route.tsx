/* eslint-disable react-refresh/only-export-components */
import Loading from '@/components/Loading';
import withAuth from '@/hocs/withAuth';
import { lazy, Suspense } from 'react';
import { Navigate, Outlet, RouteObject } from 'react-router-dom';

export const ROUTES = {
  home: '/private/',
  notfound: '*',
  auth: '/private/auth',
  vhs: '/private/vhs',
  signIn: '/private/auth/signin',
  signUp: '/private/auth/signup',
  forgotPassword: '/private/auth/forgot-password',
  resetPassword: '/private/auth/reset-password',
  allMail: '/private/home',
  schedule: '/private/schedule',
  scheduleList: '/private/schedule/schedule-list',
  scheduleByService: '/private/schedule/schedule-by-service',
  verifyEmail: '/private/auth/verify-email',
  quoteResults: '/private/schedule/quote/results',
};

const NotFound = lazy(() => import('@/components/not-found/index'));
const AuthLayout = () => (
  <div className="flex h-screen bg-worldMap bg-center  bg-cover w-screen items-center justify-center">
    <div className="rounded-lg w-full max-w-md">
      <Outlet />
    </div>
  </div>
);
const SignIn = lazy(() => import('@/pages/auth/SignIn'));
const SignUp = lazy(() => import('@/pages/auth/Signup'));
const Home = lazy(() => import('@/pages/home/Home'));
const ForgotPassword = lazy(
  () => import('@/layouts/auth-layout/ForgotPassword'),
);
const ResetPassword = lazy(() => import('@/layouts/auth-layout/ResetPassword'));
const ScheduleListForm = lazy(
  () => import('@/pages/schedule/ScheduleSearchForm'),
);
const VerifyEmail = lazy(() => import('@/layouts/auth-layout/VerifyEmail'));
const BaseLayout = lazy(() => import('@/layouts/BaseLayout'));
const VHS = lazy(() => import('@/pages/vhs/VHS'));

const routes = (allowRoutes: string[]): RouteObject[] => {
  const filteredRoute = baseRoutes;
  filteredRoute[1].children = filteredRoute[1].children.filter((route) =>
    allowRoutes.some((allowRoute) => route.path.includes(allowRoute)),
  );
  return filteredRoute;
};

export const baseRoutes: RouteObject[] = [
  // {
  //   path: ROUTES.home,
  //   element: (
  //     <Suspense fallback={<Loading />}>
  //       <BaseLayout />
  //     </Suspense>
  //   ),
  //   children: [
  //     {
  //       index: true,
  //       element: <Navigate to={ROUTES.allMail} replace />,
  //     },
  //     {
  //       path: ROUTES.allMail,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <Home />
  //         </Suspense>
  //       ),
  //     },
  //   ],
  // },
  // {
  //   path: ROUTES.auth,
  //   element: (
  //     <Suspense fallback={<Loading />}>
  //       <AuthLayout />
  //     </Suspense>
  //   ),
  //   children: [
  //     {
  //       index: true,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <SignIn />
  //         </Suspense>
  //       ),
  //     },
  //     {
  //       path: ROUTES.signIn,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <SignIn />
  //         </Suspense>
  //       ),
  //     },
  //     {
  //       path: ROUTES.signUp,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <SignUp />
  //         </Suspense>
  //       ),
  //     },
  //     {
  //       path: ROUTES.forgotPassword,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <ForgotPassword />
  //         </Suspense>
  //       ),
  //     },
  //     {
  //       path: ROUTES.resetPassword,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <ResetPassword />
  //         </Suspense>
  //       ),
  //     },
  //     {
  //       path: ROUTES.verifyEmail,
  //       element: (
  //         <Suspense fallback={<Loading />}>
  //           <VerifyEmail />
  //         </Suspense>
  //       ),
  //     },
  //   ],
  // },
  {
    path: ROUTES.vhs,
    element: (
      <Suspense fallback={<Loading />}>
        <VHS />
      </Suspense>
    ),
  },
  {
    path: ROUTES.schedule,
    element: (
      <Suspense fallback={<Loading />}>
        <BaseLayout withAuth={withAuth} />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.scheduleList} replace />,
      },
      {
        path: ROUTES.scheduleList,
        element: (
          <Suspense fallback={<Loading />}>
            <ScheduleListForm />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: ROUTES.notfound,
    element: (
      <Suspense fallback={<Loading />}>
        <NotFound />
      </Suspense>
    ),
  },
];

export default routes;
