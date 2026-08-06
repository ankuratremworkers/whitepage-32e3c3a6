import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { AppShell } from './components/AppShell';
import { DashboardPage } from './pages/Dashboard';
import { EngineersPage } from './pages/Engineers';
import { JobsPage } from './pages/Jobs';

// Root — routes are declared here and only here.
export function App() {
  // DELIBERATE: reproduces the e2f041 white page — HTTP 200, empty #root.
  throw new Error('deliberate white page: the smoke gate must catch this');
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <AppShell>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/engineers" element={<EngineersPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </Router>
  );
}
