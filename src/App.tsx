import { lazy, Suspense } from 'react'
import { LoaderCircle } from 'lucide-react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Login = lazy(() => import('./Auth/Login'))
const Register = lazy(() => import('./Auth/Register'))
const Layout = lazy(() => import('./Layout/Layout'))
const ErrorPage = lazy(() => import('./Error/Error'))
const NotFound404 = lazy(() => import('./Error/NotFound404'))
const Dashboard = lazy(() => import('./Pages/Dashboard/Dashboard'))
const Debts = lazy(() => import('./Pages/Debts/Debts'))
const Archive = lazy(() => import('./Pages/Archive/Archive'))
const Folders = lazy(() => import('./Pages/Folders/Folders'))
const Contacts = lazy(() => import('./Pages/Contacts/Contacts'))
const Users = lazy(() => import('./Pages/Users/Users'))
const Home = lazy(() => import('./Pages/Home/Home'))
const Profile = lazy(() => import('./Pages/Profile/Profile'))

function LoadingFallback() {
  const { t } = useTranslation()

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center gap-3 bg-[#070a10] text-sm font-medium text-[#c5ccd7]"
    >
      <LoaderCircle aria-hidden="true" className="size-5 animate-spin text-[#5b8def]" />
      <span>{t('common.loading')}</span>
    </div>
  )
}

export default function App() {
  const router = createBrowserRouter([
    {
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <Home/>
        },
        {
          path: '/login',
          element: <Login/>
        },
        {
          path: '/register',
          element: <Register/>
        },
        {
          element: <Layout/>,
          children: [
            {
              path: '/dashboard',
              element: <Dashboard/>
            },
            {
              path: '/debt',
              element: <Debts/>
            },
            {
              path: '/archive',
              element: <Archive/>
            },
            {
              path: '/folders',
              element: <Folders/>
            },
            {
              path: '/contacts',
              element: <Contacts/>
            },
            {
              path: '/users',
              element: <Users/>
            },
            {
              path: '/profile',
              element: <Profile/>
            }
          ]
        },
        {
          path: '*',
          element: <NotFound404/>
        }
      ]
    }
  ])

  return (
    <Suspense fallback={<LoadingFallback />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}
