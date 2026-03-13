import { useState } from "react";

export default function WebhookForm({ submit }) {
    const [url, setUrl] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = () => {
        submit({
            type: "WEBHOOK",
            data: {
                url,
                method: "POST",
                body: {
                    message
                }
            },
            meta: {
                source: "dashboard-ui"
            }
        });
    };

    return (
        <div>
            <input
                placeholder="Webhook URL"
                value={url}
                onChange={e => setUrl(e.target.value)}
            />
            <br />
            <textarea
                placeholder="Message"
                value={message}
                onChange={e => setMessage(e.target.value)}
            />
            <br />
            <button onClick={handleSubmit}>Queue Webhook</button>
        </div>
    );
}
