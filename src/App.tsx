import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { KioskProvider } from './context/KioskContext'
import { KioskLayout } from './components/KioskLayout'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { BillPaymentPage } from './pages/BillPaymentPage'
import { GrievancePage } from './pages/GrievancePage'
import { NewConnectionPage } from './pages/NewConnectionPage'
import { EmergencyPage } from './pages/EmergencyPage'
import { AuthPage } from './pages/AuthPage'
import { AdminDashboard } from './pages/AdminDashboard'
import { PrintReceiptPage } from './pages/PrintReceiptPage'
import { StatusTrackingPage } from './pages/StatusTrackingPage'
import { DocumentUploadPage } from './pages/DocumentUploadPage'

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <KioskProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-primary focus:text-white">
            Skip to main content
          </a>
          <Routes>
            <Route path="/" element={<KioskLayout />}>
              <Route index element={<HomePage />} />
              <Route path="services/:service" element={<ServicesPage />} />
              <Route path="bill/:service" element={<BillPaymentPage />} />
              <Route path="grievance" element={<GrievancePage />} />
              <Route path="connection/:service" element={<NewConnectionPage />} />
              <Route path="emergency" element={<EmergencyPage />} />
              <Route path="status" element={<StatusTrackingPage />} />
              <Route path="documents" element={<DocumentUploadPage />} />
              <Route path="documents/:service" element={<DocumentUploadPage />} />
              <Route path="auth" element={<AuthPage />} />
              <Route path="print" element={<PrintReceiptPage />} />
              <Route path="admin" element={<AdminDashboard />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </KioskProvider>
      </LanguageProvider>
    </AuthProvider>
  )
}

export default App
