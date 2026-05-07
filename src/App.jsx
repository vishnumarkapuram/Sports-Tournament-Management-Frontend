import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

import LoginForm from './pages/LoginForm';
import RegisterForm from './pages/RegisterForm';
import TournamentList from './pages/TournamentList';
import CreateTournamentPage from './pages/CreateTournamentPage';
import EditTournamentPage from './pages/EditTournamentPage';
import TeamList from './pages/TeamList';
import RegisterTeamPage from './pages/RegisterTeamPage';
import EditTeamPage from './pages/EditTeamPage';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/tournaments" />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            
            <Route path="/tournaments" element={<ProtectedRoute><TournamentList /></ProtectedRoute>} />
            <Route path="/tournaments/create" element={<ProtectedRoute requireAdmin={true}><CreateTournamentPage /></ProtectedRoute>} />
            <Route path="/tournaments/:id/edit" element={<ProtectedRoute requireAdmin={true}><EditTournamentPage /></ProtectedRoute>} />
            
            <Route path="/teams" element={<ProtectedRoute><TeamList /></ProtectedRoute>} />
            <Route path="/teams/register" element={<ProtectedRoute><RegisterTeamPage /></ProtectedRoute>} />
            <Route path="/teams/:id/edit" element={<ProtectedRoute><EditTeamPage /></ProtectedRoute>} />
            
            {/* Catch-all route to redirect unknown URLs to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
