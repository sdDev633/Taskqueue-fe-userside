export default function Tabs({ active, setActive }) {
    return (
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
            <button onClick={() => setActive("WEBHOOK")}>Webhook</button>
            <button onClick={() => setActive("EMAIL")}>Email</button>
            <button onClick={() => setActive("PDF")}>PDF</button>
        </div>
    );
}

