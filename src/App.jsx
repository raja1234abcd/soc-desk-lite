import { useState, useEffect } from "react";
import {
  ShieldAlert,
  LayoutDashboard,
  Activity,
  FileSearch,
  Settings,
  Bell,
  Search,
  ShieldCheck,
  Wifi,
  Menu,
  X,
  AlertTriangle,
  Clock3,
  RefreshCw,
} from "lucide-react";

import "./App.css";
import StatCard from "./components/StatCard";
import { ThreatChart } from "./components/ThreatChart";
import { initialAlerts, eventTrend } from "./data/alerts";
import IncidentCenter from "./components/IncidentCenter";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Live Alerts", icon: Activity },
  { name: "Investigations", icon: FileSearch },
  { name: "Security Status", icon: ShieldCheck },
];

function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [alerts, setAlerts] = useState(() => {
    try {
      const saved = localStorage.getItem("soc-desk-alerts");
      return saved ? JSON.parse(saved) : initialAlerts;
    } catch {
      return initialAlerts;
    }
  });

  useEffect(() => {
    localStorage.setItem("soc-desk-alerts", JSON.stringify(alerts));
  }, [alerts]);

  const [totalEvents, setTotalEvents] = useState(1284);

  const [trend, setTrend] = useState(eventTrend);

  const [simulationRunning, setSimulationRunning] = useState(false);

  const threatScenarios = [
    {
      title: "Multiple Failed Login Attempts",
      type: "Brute Force",
      severity: "Critical",
    },
    {
      title: "Suspicious PowerShell Execution",
      type: "Malware",
      severity: "High",
    },
    {
      title: "Unusual Outbound Network Traffic",
      type: "Network Anomaly",
      severity: "Medium",
    },
    {
      title: "Port Scanning Detected",
      type: "Reconnaissance",
      severity: "High",
    },
    {
      title: "Unauthorized Access Attempt",
      type: "Unauthorized Access",
      severity: "Critical",
    },
    {
      title: "Unusual DNS Requests",
      type: "DNS Anomaly",
      severity: "Low",
    },
  ];

  function generateThreat() {
    const scenario =
      threatScenarios[Math.floor(Math.random() * threatScenarios.length)];

    const exampleRanges = ["192.0.2.", "198.51.100.", "203.0.113."];

    const ipRange =
      exampleRanges[Math.floor(Math.random() * exampleRanges.length)];

    const newAlert = {
      id: `SOC-${Date.now()}`,
      title: scenario.title,
      sourceIP: `${ipRange}${Math.floor(Math.random() * 200) + 1}`,
      type: scenario.type,
      severity: scenario.severity,
      status: "Open",
      timestamp: new Date().toISOString(),
      notes: [],
    };

    setAlerts((current) => [newAlert, ...current]);

    setTotalEvents((current) => current + 1);

    setTrend((current) => [
      ...current.slice(1),
      {
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        events: Math.floor(Math.random() * 100) + 50,
      },
    ]);
  }

  useEffect(() => {
    if (!simulationRunning) return;

    const interval = setInterval(() => {
      generateThreat();
    }, 8000);

    return () => clearInterval(interval);
  }, [simulationRunning]);

  const threatCount = alerts.filter(
    (a) => a.status !== "False Positive",
  ).length;

  const investigatingCount = alerts.filter(
    (a) => a.status === "Investigating",
  ).length;

  const resolvedCount = alerts.filter((a) => a.status === "Resolved").length;

  return (
    <div className="app">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h2>
              SOC<span>DESK</span>
            </h2>
            <small>SECURITY OPERATIONS</small>
          </div>
          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="analyst-card">
            <div className="analyst-avatar">RA</div>
            <div>
              <strong>Security Analyst</strong>
              <small>LEVEL 01 · ACTIVE</small>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setSidebarOpen(true)}>
            <Menu />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>{active}</strong>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span className="pulse"></span>
              SYSTEM OPERATIONAL
            </div>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <div className="top-avatar">RA</div>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                <Wifi size={14} /> SECURITY INTELLIGENCE CENTER
              </div>
              <h1>
                Command <span>Center</span>
              </h1>
              <p>Monitor threats. Investigate incidents. Protect assets.</p>
            </div>

            <div className="heading-time">
              <span>ENVIRONMENT</span>
              <strong>SIMULATION MODE</strong>
            </div>
          </div>

          {active === "Dashboard" || active === "Security Status" ? (
            <div className="dashboard">
              <div className="section-heading">
                <div>
                  <h2>Security Overview</h2>
                  <p>System-wide threat monitoring and analytics</p>
                </div>

                <div className="simulation-controls">
                  <button className="refresh-button" onClick={generateThreat}>
                    + Generate Alert
                  </button>

                  <button
                    className={`simulation-button ${
                      simulationRunning ? "running" : ""
                    }`}
                    onClick={() => setSimulationRunning((value) => !value)}
                  >
                    <span className="simulation-dot" />
                    {simulationRunning ? "Stop Simulation" : "Start Simulation"}
                  </button>
                </div>
              </div>

              <div className="stats-grid">
                <StatCard
                  title="Total Events"
                  value={totalEvents.toLocaleString()}
                  icon={Activity}
                  color="#B4FF39"
                  description="Simulated event volume"
                />

                <StatCard
                  title="Threats Detected"
                  value={threatCount}
                  icon={AlertTriangle}
                  color="#FF5263"
                  description="Current security alerts"
                />

                <StatCard
                  title="Investigating"
                  value={investigatingCount}
                  icon={Clock3}
                  color="#BD91FF"
                  description="Awaiting investigation"
                />

                <StatCard
                  title="Resolved"
                  value={resolvedCount}
                  icon={ShieldCheck}
                  color="#42D6A4"
                  description="Resolved incidents"
                />
              </div>

              <ThreatChart trend={trend} alerts={alerts} />

              <div className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Security Activity</h3>
                    <p>Latest detected security events</p>
                  </div>
                  <span className="chart-tag">{alerts.length} ALERTS</span>
                </div>

                <div className="activity-list">
                  {alerts.slice(0, 5).map((alert) => (
                    <div className="activity-row" key={alert.id}>
                      <div>
                        <strong>{alert.title}</strong>
                        <small>
                          {alert.id} · {alert.sourceIP}
                        </small>
                      </div>

                      <span
                        className={`severity-pill ${alert.severity.toLowerCase()}`}
                      >
                        {alert.severity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : active === "Live Alerts" ? (
            <IncidentCenter
              key="all-alerts"
              alerts={alerts}
              setAlerts={setAlerts}
              initialView="all"
            />
          ) : active === "Investigations" ? (
            <IncidentCenter
              key="investigations"
              alerts={alerts}
              setAlerts={setAlerts}
              initialView="investigations"
            />
          ) : null}
        </section>
      </main>
    </div>
  );
}

export default App;
