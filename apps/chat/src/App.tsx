import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { AuthProvider, PaymentProvider } from '@/contexts'
import {
  NotFound,
  ErrorPage,
  Login,
  SignUp,
  Dashboard,
  Chat,
  PaymentSuccess,
  PaymentCancel,
  VerifyEmail,
  ForgotPassword,
  ResetPassword,
  Persona,
} from '@/pages'
import { ProtectedRoute } from '@/components/ProtectedRoute'

const router = createBrowserRouter([
  // Chat page without Layout (has its own navigation)
  {
    path: '/chat',
    element: <ProtectedRoute><Chat /></ProtectedRoute>,
    errorElement: <ErrorPage />,
  },
  {
    path: '/chat/:conversationId',
    element: <ProtectedRoute><Chat /></ProtectedRoute>,
    errorElement: <ErrorPage />,
  },
  // Persona-selection page (full-screen, no Layout). Shown to new users
  // immediately after first login; gated by ProtectedRoute.
  {
    path: '/persona',
    element: <ProtectedRoute><Persona /></ProtectedRoute>,
    errorElement: <ErrorPage />,
  },
  // Pages with Layout (header/footer)
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to="/chat" replace />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'signup',
        element: <SignUp />,
      },
      {
        path: 'verify',
        element: <VerifyEmail />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: 'reset-password',
        element: <ResetPassword />,
      },
      {
        path: 'dashboard',
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
      },
      {
        path: 'payment/success',
        element: <ProtectedRoute><PaymentSuccess /></ProtectedRoute>,
      },
      {
        path: 'payment/cancel',
        element: <ProtectedRoute><PaymentCancel /></ProtectedRoute>,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])

function App() {
  return (
    <AuthProvider>
      <PaymentProvider>
        <RouterProvider router={router} />
      </PaymentProvider>
    </AuthProvider>
  )
}

export default App
