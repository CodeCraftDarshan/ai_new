import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopNavBar from './components/TopNavBar';
import Dashboard from './pages/Dashboard';
import ClusterInvestigation from './pages/ClusterInvestigation';
import ResolutionHub from './pages/ResolutionHub';
import TraceabilityMatrix from './pages/TraceabilityMatrix';
import Settings from './pages/Settings';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <TopNavBar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/investigation/:id" element={<ClusterInvestigation />} />
          <Route path="/resolution/:id" element={<ResolutionHub />} />
          <Route path="/traceability/:batchId" element={<TraceabilityMatrix />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
