import { useEffect, useState } from "react";
import axios from "axios";
import { ShieldCheck, Waves } from "lucide-react";

export default function App() {
    const [health, setHealth] = useState("Checking backend…");
    const [description, setDescription] = useState("");
    const [sending, setSending] = useState(false);
    const [receipt, setReceipt] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("/api/health")
            .then(() => setHealth("Backend connected"))
            .catch(() => setHealth("Backend offline"));
    }, []);

    async function submitReport(event) {
        event.preventDefault();
        const text = description.trim();
        if (!text || sending) return;

        setSending(true);
        setError("");
        setReceipt(null);

        try {
            const { data } = await axios.post("/api/incidents", {
                description: text,
            });
            setReceipt(data);
            setDescription("");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Couldn’t confirm the report was saved. Check the connection. Your text is still here."
            );
        } finally {
            setSending(false);
        }
    }

    return (
        <main className="container py-4">
            <header className="hero p-4 p-md-5 rounded-4 mb-4">
                <Waves size={40} aria-hidden="true" />
                <p className="text-uppercase small mt-3 mb-1">Flood & cyclone coordination</p>
                <h1 className="display-4 fw-bold">ReliefRoute</h1>
                <span className="badge text-bg-light" role="status">{health}</span>
            </header>

            <section className="card p-4 mb-3">
                <h2 className="h4">Citizen reporting</h2>
                <p className="text-secondary">Use a fictional incident for this demo.</p>

                <form onSubmit={submitReport}>
                    <label htmlFor="description" className="form-label">
                        What happened and where?
                    </label>
                    <textarea
                        id="description"
                        className="form-control mb-3"
                        rows={3}
                        placeholder="Example: Floodwater is covering the road near the school gate."
                        value={description}
                        onChange={(event) => {
                            setDescription(event.target.value);
                            setReceipt(null);
                            setError("");
                        }}
                        disabled={sending}
                        required
                    />
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={sending || !description.trim()}
                    >
                        {sending ? "Submitting…" : "Submit demo report"}
                    </button>
                </form>

                {receipt && (
                    <p className="alert alert-success mt-3 mb-0" role="status">
                        Report #{receipt.id} saved. Status: {receipt.status}.
                    </p>
                )}
                {error && <p className="alert alert-warning mt-3 mb-0" role="alert">{error}</p>}
            </section>

            <div className="row g-3">
                {["Incident dashboard", "Emergency map", "Resource coordination"].map((name) => (
                    <div className="col-12 col-md-4" key={name}>
                        <section className="card h-100 p-3">
                            <h2 className="h5">{name}</h2>
                            <p className="text-secondary mb-0">Implementation pending.</p>
                        </section>
                    </div>
                ))}
            </div>

            <p className="mt-4 text-secondary">
                <ShieldCheck size={18} aria-hidden="true" /> Hackathon demo. Reports stay in the project database.
            </p>
        </main>
    );
}