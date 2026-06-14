import { useEffect, useState } from "react";

const defaultMetric = { category: "", value: "", unit: "", notes: "" };

function App() {
  const [metrics, setMetrics] = useState([]);
  const [form, setForm] = useState(defaultMetric);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/metrics")
      .then((res) => res.json())
      .then((data) => {
        setMetrics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load metrics.");
        setLoading(false);
      });
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    const payload = {
      category: form.category.trim(),
      value: Number(form.value),
      unit: form.unit.trim(),
      notes: form.notes.trim()
    };

    if (!payload.category || Number.isNaN(payload.value)) {
      setError("Please enter a category and numeric value.");
      return;
    }

    const response = await fetch("/api/metrics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      setError("Failed to save metric.");
      return;
    }

    const created = await response.json();
    setMetrics((current) => [created, ...current]);
    setForm(defaultMetric);
  };

  return (
    <div className="app-shell">
      <header>
        <div>
          <p className="eyebrow">Fitness metrics dashboard</p>
          <h1>TomFitness</h1>
          <p>Track weight, body composition, workouts, and more.</p>
        </div>
      </header>

      <section className="panel">
        <h2>Add a metric</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Category
            <input name="category" value={form.category} onChange={handleChange} required />
          </label>
          <label>
            Value
            <input name="value" type="number" step="any" value={form.value} onChange={handleChange} required />
          </label>
          <label>
            Unit
            <input name="unit" value={form.unit} onChange={handleChange} placeholder="lb, %, min" />
          </label>
          <label>
            Notes
            <textarea name="notes" value={form.notes} onChange={handleChange} rows="3" />
          </label>
          <button type="submit">Save metric</button>
          {error && <p className="error">{error}</p>}
        </form>
      </section>

      <section className="panel">
        <h2>Recent metrics</h2>
        {loading ? (
          <p>Loading metrics…</p>
        ) : metrics.length === 0 ? (
          <p>No metrics recorded yet.</p>
        ) : (
          <div className="metrics-grid">
            {metrics.map((item) => (
              <article key={item.id} className="metric-card">
                <p className="metric-label">{item.category}</p>
                <p className="metric-value">
                  {item.value} {item.unit}
                </p>
                <p className="metric-notes">{item.notes || "No notes"}</p>
                <p className="metric-time">{new Date(item.recordedAt).toLocaleString()}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
