import { FaCar, FaGasPump, FaChartLine } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div id="dashboard-page">
      <h1>Dashboard</h1>

      <div id="dashboard-cards">
        <StatCard title="Total Vehicles" value="128" icon={<FaCar />} />
        <StatCard title="Fuel Usage" value="3,240 L" icon={<FaGasPump />} />
        <StatCard title="Efficiency Score" value="87%" icon={<FaChartLine />} />
      </div>

      <div id="dashboard-graphs">
        <div className="graph-box">
          <h2>Fuel Trends</h2>
          <div>Chart coming soon...</div>
        </div>
        <div className="graph-box">
          <h2>Vehicle Health</h2>
          <div>Chart coming soon...</div>
        </div>
      </div>

      <div className="graph-box">
        <h2>Recent Activity</h2>
        <ul>
          <li>🚗 Vehicle A serviced</li>
          <li>⛽ Fuel usage increased by 5%</li>
          <li>⚠️ Maintenance alert triggered</li>
        </ul>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode; }) {
  return (
    <div className="dashboard-card">
      <div>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
      <div className="icon">{icon}</div>
    </div>
  );
}