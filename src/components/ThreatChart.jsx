
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from "recharts";

const COLORS = {
  Critical: "#FF5263",
  High: "#FF9F43",
  Medium: "#BD91FF",
  Low: "#42D6A4"
};

export function ThreatChart({ trend, alerts }) {
  const severityData = ["Critical", "High", "Medium", "Low"].map(
    severity => ({
      name: severity,
      value: alerts.filter(a => a.severity === severity).length
    })
  );

  return (
    <div className="charts-grid">

      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Security Event Traffic</h3>
            <p>Simulated event volume · Hourly</p>
          </div>
          <span className="chart-tag">7 HOURS</span>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="eventGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B4FF39" stopOpacity={0.3}/>
                  <stop offset="100%" stopColor="#B4FF39" stopOpacity={0}/>
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#292938" strokeDasharray="3 3"/>
              <XAxis dataKey="time" stroke="#77778b" fontSize={11}/>
              <YAxis stroke="#77778b" fontSize={11}/>
              <Tooltip
                contentStyle={{
                  background: "#171722",
                  border: "1px solid #38384b",
                  borderRadius: 8,
                  color: "#fff"
                }}
              />

              <Area
                type="monotone"
                dataKey="events"
                stroke="#B4FF39"
                strokeWidth={2}
                fill="url(#eventGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Threat Severity</h3>
            <p>Current alert distribution</p>
          </div>
          <span className="chart-tag">LIVE DATA</span>
        </div>

        <div className="chart-container donut-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={severityData}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={5}
              >
                {severityData.map(item => (
                  <Cell key={item.name} fill={COLORS[item.name]}/>
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#171722",
                  border: "1px solid #38384b",
                  borderRadius: 8,
                  color: "#fff"
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="severity-legend">
          {severityData.map(item => (
            <div key={item.name}>
              <span>
                <i style={{background: COLORS[item.name]}}/>
                {item.name}
              </span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
