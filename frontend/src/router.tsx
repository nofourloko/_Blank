import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Panel from './pages/Panel';
import Planning from './pages/Planning';
import Diet from './pages/Diet';
import Journal from './pages/Journal';
import ProtectedRoute from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'panel',
        element: (
          <ProtectedRoute requireAuth={false}>
            <Panel />
          </ProtectedRoute>
        ),
      },
      {
        path: 'planning',
        element: (
          <ProtectedRoute requireAuth={false}>
            <Planning />
          </ProtectedRoute>
        ),
      },
      {
        path: 'diets',
        element: (
          <ProtectedRoute requireAuth={false}>
            <Diet />
          </ProtectedRoute>
        ),
      },
      {
        path: 'journal',
        element: (
          <ProtectedRoute requireAuth={false}>
            <Journal />
          </ProtectedRoute>
        ),
      },
      {
        path: 'login',
        element: (
          <ProtectedRoute requireAuth={false}>
            <Login />
          </ProtectedRoute>
        ),
      },
      {
        path: 'register',
        element: (
          <ProtectedRoute requireAuth={false}>
            <Register />
          </ProtectedRoute>
        ),
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]); 