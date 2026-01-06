import { useEffect, useState } from "react";
import "./Reports.css";
import API_BASE_URL from "../config/api";

function Reports() {
  const [summary, setSummary] = useState({
    totalProduction: 0,
    avgOEE: 0,
    totalDowntime: 0,
    defectRate: 0,
  });

  const [machines, setMachines] = useState([]);
  const [search, setSearch] = useState(""); // ✅ SEARCH STATE

  useEffect(() => {
    fetchSummary();
    fetchMachines();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/reports/summary`);
      if (!res.ok) return;
      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error("Failed to load report summary");
    }
  };

  const fetchMachines = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/reports/machine`);
      if (!res.ok) return;
      const data = await res.json();
      setMachines(data);
    } catch (err) {
      console.error("Failed to load machine data");
    }
  };

  // ✅ FILTER LOGIC
  const filteredMachines = machines.filter((m) =>
    `${m.machine} ${m.defectReason} ${m.productionDate}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const downloadCSV = () => {
    if (filteredMachines.length === 0) return;

    const headers = [
      "Machine",
      "Good Quantity",
      "Defect Quantity",
      "Downtime (min)",
      "Defect Reason",
      "Date",
    ];

    const rows = filteredMachines.map((m) => [
      m.machine,
      m.goodQty,
      m.defectQty,
      m.downtime,
      m.defectReason || "-",
      m.productionDate,
    ]);

    const csvContent =
      headers.join(",") +
      "\n" +
      rows.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "machine-wise-analysis.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      {/* HEADER WITH SEARCH */}
      <div className="reports-header">
        <div>
          <h1 className="title">Reports & Analysis</h1>
          <p className="subtitle">
            Analyze production performance over selected periods.
          </p>
        </div>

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
          <h2>{summary.totalProduction} units</h2>
          <p>Total Production</p>
        </div>

        <div className="card green">
          <h2>{summary.avgOEE}%</h2>
          <p>Average OEE</p>
        </div>

        <div className="card yellow">
          <h2>{summary.totalDowntime} min</h2>
          <p>Total Downtime</p>
        </div>

        <div className="card red">
          <h2>{summary.defectRate}%</h2>
          <p>Defect Rate</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <div className="table-header">
          <h2>Machine-wise Analysis</h2>

          <button className="download-btn" onClick={downloadCSV}>
            Download
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Machine</th>
              <th>Good Qty</th>
              <th>Defect Qty</th>
              <th>Downtime (min)</th>
              <th>Defect Reason</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredMachines.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No matching records
                </td>
              </tr>
            ) : (
              filteredMachines.map((m, i) => (
                <tr key={i}>
                  <td>{m.machine}</td>
                  <td>{m.goodQty}</td>
                  <td>{m.defectQty}</td>
                  <td>{m.downtime}</td>
                  <td>{m.defectReason || "-"}</td>
                  <td>{m.productionDate}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
