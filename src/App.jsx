import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatsCard from "./components/StatsCard";
import EmployeeTable from "./components/EmployeeTable";
import RecentActivity from "./components/RecentActivity";

import Employees from "./pages/Employees";
import Analytics from "./pages/Analytics";
import BotAnalytics from "./pages/BotAnalytics";

function App() {
  const [dashboard, setDashboard] = useState({
    newJoiners: 0,
    completed: 0,
    pending: 0,
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <Routes>

          {/* Dashboard (Home Page) */}
          <Route
            path="/"
            element={
              <>
                <Navbar />

                <div className="cards">
                  <StatsCard
                    title="New Joiners Today"
                    value={dashboard.newJoiners}
                  />

                  <StatsCard
                    title="Completed Onboardings"
                    value={dashboard.completed}
                  />

                  <StatsCard
                    title="Pending Tasks"
                    value={dashboard.pending}
                  />
                </div>

                <div className="content">
                  <EmployeeTable />
                  <RecentActivity />
                </div>
              </>
            }
          />

          {/* Other Pages */}
          <Route path="/employees" element={<Employees />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/bot-analytics" element={<BotAnalytics />} />

        </Routes>
      </div>
    </div>
  );
}

export default App;