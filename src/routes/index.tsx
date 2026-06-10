import { createBrowserRouter, Navigate } from 'react-router-dom'
import PageLayout from '@/components/layout/PageLayout'
import HomePage from '@/pages/HomePage'
import ServicesPage from '@/pages/ServicesPage'
import DiagnosticsPage from '@/pages/DiagnosticsPage'
import MaintenancePage from '@/pages/MaintenancePage'
import TireServicePage from '@/pages/TireServicePage'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import LegalNoticePage from '@/pages/LegalNoticePage'
import NotFoundPage from '@/pages/NotFoundPage'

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
