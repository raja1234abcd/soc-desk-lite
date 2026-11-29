
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  X,
  ShieldAlert,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  FileText,
  ChevronRight,
  Plus,
  RotateCcw
} from "lucide-react";

const severityColors = {
  Critical: "critical",
  High: "high",
  Medium: "medium",
  Low: "low"
};

const statuses = [
  "Open",
  "Investigating",
  "Resolved",
  "False Positive"
];

export default function IncidentCenter({
  alerts,
  setAlerts,
  initialView = "all"
}) {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [status, setStatus] = useState(
    initialView === "investigations" ? "Investigating" : "All"
  );
  const [selectedId, setSelectedId] = useState(null);
  const [note, setNote] = useState("");

  const selectedAlert = alerts.find(
    alert => alert.id === selectedId
  );

  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const query = search.toLowerCase();

      const matchesSearch = [
        alert.id,
        alert.title,
        alert.sourceIP,
        alert.type
      ].some(value =>
        value.toLowerCase().includes(query)
      );

      const matchesSeverity =
        severity === "All" || alert.severity === severity;

      const matchesStatus =
        status === "All" || alert.status === status;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [alerts, search, severity, status]);

  function updateStatus(id, newStatus) {
    setAlerts(current =>
      current.map(alert =>
        alert.id === id
          ? { ...alert, status: newStatus }
          : alert
      )
    );
  }

  function addNote() {
    if (!note.trim() || !selectedAlert) return;

    const newNote = {
      id: crypto.randomUUID(),
      text: note.trim(),
      createdAt: new Date().toISOString()
    };

    setAlerts(current =>
      current.map(alert =>
        alert.id === selectedId
          ? {
              ...alert,
              notes: [...(alert.notes || []), newNote]
            }
          : alert
      )
    );

    setNote("");
  }

  function resetFilters() {
    setSearch("");
    setSeverity("All");
    setStatus("All");
  }

  return (
    <div className="incident-workspace">

      <div className="section-heading incident-heading">
        <div>
          <div className="eyebrow">
            <ShieldAlert size={14} /> INCIDENT RESPONSE
          </div>
          <h2>
            {initialView === "investigations"
              ? "Investigations"
              : "Security Alerts"}
          </h2>
          <p>Analyze, prioritize and manage security incidents.</p>
        </div>

        <div className="incident-count">
          {filteredAlerts.length} / {alerts.length} EVENTS
        </div>
      </div>

      <div className="incident-filters">

        <div className="search-box">
          <Search size={17}/>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search ID, IP address or event..."
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <X size={15}/>
            </button>
          )}
        </div>

        <div className="filter-control">
          <Filter size={15}/>
          <select
            value={severity}
            onChange={e => setSeverity(e.target.value)}
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="filter-control">
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {statuses.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        <button className="reset-button" onClick={resetFilters}>
          <RotateCcw size={14}/> Reset
        </button>
      </div>

      <div className="incident-layout">

        <div className="panel incident-table-panel">
          <div className="table-scroll">
            <table className="incident-table">
              <thead>
                <tr>
                  <th>INCIDENT</th>
                  <th>SEVERITY</th>
                  <th>STATUS</th>
                  <th>TIME</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {filteredAlerts.map(alert => (
                  <tr
                    key={alert.id}
                    onClick={() => setSelectedId(alert.id)}
                    className={selectedId === alert.id ? "selected-row" : ""}
                  >
                    <td>
                      <strong>{alert.title}</strong>
                      <small>{alert.id} · {alert.sourceIP}</small>
                    </td>

                    <td>
                      <span className={`severity-pill ${severityColors[alert.severity]}`}>
                        {alert.severity}
                      </span>
                    </td>

                    <td>
                      <span className={`status-label ${alert.status.toLowerCase().replace(" ", "-")}`}>
                        {alert.status}
                      </span>
                    </td>

                    <td className="time-cell">
                      {new Date(alert.timestamp).toLocaleTimeString(
                        [], { hour: "2-digit", minute: "2-digit" }
                      )}
                    </td>

                    <td>
                      <ChevronRight size={16}/>
                    </td>
                  </tr>
                ))}

                {filteredAlerts.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No matching security events found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="panel detail-panel">

          {!selectedAlert ? (
            <div className="detail-empty">
              <FileText size={34}/>
              <h3>Incident Investigation</h3>
              <p>Select an alert to inspect its details and manage its status.</p>
            </div>
          ) : (
            <>
              <div className="detail-header">
                <div>
                  <span className="detail-id">{selectedAlert.id}</span>
                  <h3>{selectedAlert.title}</h3>
                </div>

                <button
                  className="close-detail"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close incident details"
                >
                  <X size={17}/>
                </button>
              </div>

              <div className="detail-tags">
                <span className={`severity-pill ${severityColors[selectedAlert.severity]}`}>
                  {selectedAlert.severity}
                </span>
                <span className="type-tag">{selectedAlert.type}</span>
              </div>

              <div className="detail-section">
                <h4>EVENT INFORMATION</h4>

                <div className="detail-field">
                  <span>Source IP</span>
                  <strong>{selectedAlert.sourceIP}</strong>
                </div>

                <div className="detail-field">
                  <span>Timestamp</span>
                  <strong>
                    {new Date(selectedAlert.timestamp).toLocaleString()}
                  </strong>
                </div>

                <div className="detail-field">
                  <span>Incident ID</span>
                  <strong>{selectedAlert.id}</strong>
                </div>

                <div className="detail-field">
                  <span>Current status</span>
                  <strong>{selectedAlert.status}</strong>
                </div>
              </div>

              <div className="detail-section">
                <h4>UPDATE INCIDENT STATUS</h4>

                <select
                  className="status-select"
                  value={selectedAlert.status}
                  onChange={e =>
                    updateStatus(selectedAlert.id, e.target.value)
                  }
                >
                  {statuses.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="detail-section notes-section">
                <h4>ANALYST NOTES</h4>

                <div className="note-input">
                  <textarea
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="Record investigation findings..."
                    rows={3}
                  />

                  <button
                    onClick={addNote}
                    disabled={!note.trim()}
                  >
                    <Plus size={15}/> Add Note
                  </button>
                </div>

                <div className="notes-list">
                  {(selectedAlert.notes || []).map(item => (
                    <div className="note-item" key={item.id}>
                      <p>{item.text}</p>
                      <small>
                        {new Date(item.createdAt).toLocaleString()}
                      </small>
                    </div>
                  ))}

                  {(!selectedAlert.notes || selectedAlert.notes.length === 0) && (
                    <p className="no-notes">No investigation notes yet.</p>
                  )}
                </div>
              </div>

            </>
          )}

        </aside>
      </div>

      <div className="incident-footer">
        <AlertTriangle size={14}/>
        SIMULATION ENVIRONMENT · NO REAL SECURITY EVENTS
      </div>

    </div>
  );
}
