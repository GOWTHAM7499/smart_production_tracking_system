import { useEffect, useState } from "react";
import "./Dashboard.css";
import API_BASE_URL from "../config/api";

function Dashboard() {
  const [summary, setSummary] = useState({
    output: 0,
    oee: 0,
    downtime: 0,
    defectRate: 0,
  });

  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState(""); // ✅ NEW

  // Load dashboard data once
  useEffect(() => {
    fetchSummary();
    fetchTable();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/dashboard/summary`);
      if (!res.ok) return;
      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error("Error loading summary", err);
    }
  };

  const fetchTable = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/dashboard/active-stages`);
      if (!res.ok) return;
      const data = await res.json();
      setRows(data);
    } catch (err) {
      console.error("Error loading table", err);
    }
  };

  // ✅ FILTER ROWS BASED ON SEARCH
  const filteredRows = rows.filter((r) => {
    const value = search.toLowerCase();
    return (
      r.workOrder?.toLowerCase().includes(value) ||
      r.stage?.toLowerCase().includes(value) ||
      r.machine?.toLowerCase().includes(value) ||
      r.productionDate?.toLowerCase().includes(value)
    );
  });

  return (
    <div className="dashboard-page">
      {/* HEADER WITH SEARCH */}
      <div className="dashboard-header">
        <h1 className="title">Production Dashboard</h1>

        {/* ✅ SEARCH BAR */}
        <input
          type="text"
          className="dashboard-search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* KPI CARDS */}
      <div className="cards">
        <div className="card">
          <h2>{summary.output}</h2>
          <p>Output</p>
        </div>

        <div className="card green">
          <h2>{summary.oee}%</h2>
          <p>OEE</p>
        </div>

        <div className="card yellow">
          <h2>{summary.downtime}</h2>
          <p>Downtime</p>
        </div>

        <div className="card red">
          <h2>{summary.defectRate}%</h2>
          <p>Defect Rate</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Stage</th>
              <th>Machine</th>
              <th>Good</th>
              <th>Defect</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No matching records found
                </td>
              </tr>
            ) : (
              filteredRows.map((r, i) => (
                <tr key={i}>
                  <td>{r.workOrder}</td>
                  <td>{r.stage}</td>
                  <td>{r.machine}</td>
                  <td>{r.goodQty}</td>
                  <td>{r.defectQty}</td>
                  <td>{r.productionDate}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
