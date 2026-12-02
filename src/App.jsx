import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { EmployeeDashboardPage } from './pages/dashboard/EmployeeDashboardPage';
import { CertificationDashboardPage } from './pages/certification/CertificationDashboardPage';
import { ModuleListPage } from './pages/certification/ModuleListPage';
import { ModuleDetailsPage } from './pages/certification/ModuleDetailsPage';
import { ModuleAssessmentPage } from './pages/certification/ModuleAssessmentPage';
import { AssessmentResultPage } from './pages/certification/AssessmentResultPage';
import { InterviewPrepPage } from './pages/interview/InterviewPrepPage';
import { QuestionRepositoryPage } from './pages/interview/QuestionRepositoryPage';
import { AiMockTestPage } from './pages/interview/AiMockTestPage';
import { QuestionContributionPage } from './pages/interview/QuestionContributionPage';
import { MyContributionsPage } from './pages/interview/MyContributionsPage';
import { AdminReviewQueuePage } from './pages/admin/AdminReviewQueuePage';
import { AdminApprovalPage } from './pages/admin/AdminApprovalPage';
import { AdminContentPage } from './pages/admin/AdminContentPage';

function RequireAuth({ children }) {
  const { user } = useApp();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function RootRedirect() {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin/review' : '/dashboard'} replace />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<RootRedirect />} />

          <Route
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            {/* Employee Screens 2-11 */}
            <Route path="/dashboard" element={<EmployeeDashboardPage />} />

            <Route path="/certifications" element={<CertificationDashboardPage />} />
            <Route path="/certifications/:certId" element={<ModuleListPage />} />
            <Route
              path="/certifications/:certId/modules/:moduleId"
              element={<ModuleDetailsPage />}
            />
            <Route
              path="/certifications/:certId/modules/:moduleId/assessment"
              element={<ModuleAssessmentPage />}
            />
            <Route
              path="/certifications/:certId/modules/:moduleId/result"
              element={<AssessmentResultPage />}
            />

            <Route path="/interview" element={<InterviewPrepPage />} />
            <Route path="/interview/repository" element={<QuestionRepositoryPage />} />
            <Route
              path="/interview/question/:questionId"
              element={<AiMockTestPage mode="question" />}
            />
            <Route
              path="/interview/mock-test"
              element={<AiMockTestPage mode="mock-test" />}
            />
            <Route path="/contribute" element={<QuestionContributionPage />} />
            <Route path="/contribute/my-contributions" element={<MyContributionsPage />}
/>

            {/* Admin Reviewer Screens 12-13 */}
            <Route path="/admin/review" element={<AdminReviewQueuePage />} />
            <Route path="/admin/review/:submissionId" element={<AdminApprovalPage />} />
            <Route path="/admin/content" element={<AdminContentPage />} />
          </Route>

          <Route path="*" element={<RootRedirect />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
