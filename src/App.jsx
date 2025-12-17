import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import UnionSummary from './pages/UnionSummary';
import ClubPerformance from './pages/ClubPerformance';
import ClubDetails from './pages/ClubDetails';
import GameAnalytics from './pages/GameAnalytics';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="union" element={<UnionSummary />} />
          <Route path="club" element={<ClubPerformance />} />
          <Route path="club-details" element={<ClubDetails />} />
          <Route path="game" element={<GameAnalytics />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
