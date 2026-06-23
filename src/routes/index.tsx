import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy } from 'react'
import PageLayout from '@/components/layout/PageLayout'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const DiagnosticsPage = lazy(() => import('@/pages/DiagnosticsPage'))
const MaintenancePage = lazy(() => import('@/pages/MaintenancePage'))
const TireServicePage = lazy(() => import('@/pages/TireServicePage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const LegalNoticePage = lazy(() => import('@/pages/LegalNoticePage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'services',
        element: <ServicesPage />,
      },
      {
        path: 'diagnostic',
        element: <DiagnosticsPage />,
      },
      {
        path: 'maintenance',
        element: <MaintenancePage />,
      },
      {
        path: 'tires',
        element: <TireServicePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'legal',
        element: <LegalNoticePage />,
      },
      // Redirects for removed pages
      {
        path: 'gallery',
        element: <Navigate to="/services" replace />,
      },
      {
        path: 'testimonials',
        element: <Navigate to="/" replace />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
