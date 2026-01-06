import { useState } from "react";
import "./ProductionEntry.css";
import API_BASE_URL from "../config/api";

function ProductionEntry() {
  const [productionDate, setProductionDate] = useState(""); // ✅ calendar-based date
  const [workOrder, setWorkOrder] = useState("");
  const [stage, setStage] = useState("");
  const [machine, setMachine] = useState("");
  const [goodQty, setGoodQty] = useState("");
  const [defectQty, setDefectQty] = useState("");
  const [downtime, setDowntime] = useState("");
  const [notes, setNotes] = useState("");

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSave = async () => {
    setMessage("");

    if (!productionDate || !workOrder || !stage || !machine) {
      setIsError(true);
      setMessage("Please fill all required fields");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/production`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productionDate, // ✅ user-selected date
          workOrder,
          stage,
          machine,
          goodQty: Number(goodQty),
          defectQty: Number(defectQty),
          downtime: Number(downtime),
          notes,
        }),
      });

      if (!response.ok) {
        setIsError(true);
        setMessage("Failed to save production entry");
        return;
      }

      setIsError(false);
      setMessage("Production entry saved successfully");

      // reset form (keep date as selected)
      setWorkOrder("");
      setStage("");
      setMachine("");
      setGoodQty("");
      setDefectQty("");
      setDowntime("");
      setNotes("");
    } catch {
      setIsError(true);
      setMessage("Server error. Please try again later.");
    }
  };

  return (
    <div className="production-page">
      <h1 className="title">Production Entry</h1>
      <p className="subtitle">
        Capture production output, downtime, and defects per machine.
      </p>

      <div className="entry-card">
        {message && (
          <p className={isError ? "msg error" : "msg success"}>{message}</p>
        )}

        <div className="form-grid">
          {/* ✅ CALENDAR DATE INPUT */}
          <div>
            <label>Production Date</label>
            <input
              type="date"
              value={productionDate}
              onChange={(e) => setProductionDate(e.target.value)}
            />
          </div>

          <div>
            <label>Work Order</label>
            <input
              type="text"
              placeholder="ORD-123"
              value={workOrder}
              onChange={(e) => setWorkOrder(e.target.value)}
            />
          </div>

          <div>
            <label>Production Stage</label>
            <select value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="">Select stage</option>
              <option>Assembly</option>
              <option>Painting</option>
              <option>Packing</option>
              <option>Design</option>
              <option>Testing</option>
            </select>
          </div>

          <div>
            <label>Machine</label>
            <input
              type="text"
              placeholder="M-01"
              value={machine}
              onChange={(e) => setMachine(e.target.value)}
            />
          </div>

          <div>
            <label>Good Quantity</label>
            <input
              type="number"
              placeholder="100"
              value={goodQty}
              onChange={(e) => setGoodQty(e.target.value)}
            />
          </div>

          <div>
            <label>Defect Quantity</label>
            <input
              type="number"
              placeholder="2"
              value={defectQty}
              onChange={(e) => setDefectQty(e.target.value)}
            />
          </div>

          <div>
            <label>Downtime (minutes)</label>
            <input
              type="number"
              placeholder="10"
              value={downtime}
              onChange={(e) => setDowntime(e.target.value)}
            />
          </div>
        </div>

        <div className="full-width">
          <label>Defect Type / Notes</label>
          <textarea
            placeholder="e.g. Surface scratch due to misalignment"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <button className="save-btn" onClick={handleSave}>
          Save Entry
        </button>
      </div>
    </div>
  );
}

export default ProductionEntry;
