import { RouterProvider } from 'react-router-dom'
import { router } from '@/routes'
import { LenisProvider } from '@/context/LenisContext'

export default function App() {
  return (
    <LenisProvider>
      <RouterProvider router={router} />
    </LenisProvider>
  )
}
