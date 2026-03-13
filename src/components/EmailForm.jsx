import { useState } from "react";

export default function EmailForm({ submit }) {
    const [to, setTo] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");

    const handleSubmit = () => {
        submit({
            type: "EMAIL",
            data: {
                from: "Local App <noreply@app.com>",
                to: to.split(",").map(e => e.trim()),
                subject,
                body,
                html: true
            },
            meta: {
                source: "dashboard-ui",
                priority: "HIGH"
            }
        });
    };

    return (
        <div>
            <input
                placeholder="To (comma separated)"
                value={to}
                onChange={e => setTo(e.target.value)}
            />
            <br />
            <input
                placeholder="Subject"
                value={subject}
                onChange={e => setSubject(e.target.value)}
            />
            <br />
            <textarea
                placeholder="HTML body"
                value={body}
                onChange={e => setBody(e.target.value)}
            />
            <br />
            <button onClick={handleSubmit}>Queue Email</button>
        </div>
    );
}
