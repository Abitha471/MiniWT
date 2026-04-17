import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import DepartmentPage from './pages/DepartmentPage';
import FacilityDetailsPage from './pages/FacilityDetailsPage';
import ContactPage from './pages/ContactPage';
import QAPage from './pages/QAPage';
import AdminResponsesPage from './pages/AdminResponsesPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/department/:deptId" element={<DepartmentPage />} />
        <Route path="/facility/:deptId/:facilityId" element={<FacilityDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/qa" element={<QAPage />} />
        <Route path="/admin" element={<AdminResponsesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
