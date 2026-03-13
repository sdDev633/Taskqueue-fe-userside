import { useState } from "react";
import Tabs from "../components/Tabs";
import WebhookForm from "../components/WebhookForm";
import EmailForm from "../components/EmailForm";
import PdfForm from "../components/PdfForm";
import { api } from "../api/api";

export default function Dashboard() {
  const [active, setActive] = useState("WEBHOOK");

  const submit = async (task) => {
    try {
      await api.post("/api/tasks", task);
      alert("Task queued successfully");
    } catch (e) {
      console.error(e);
      alert("Failed to queue task");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "700px" }}>
      <h2>Task Queue Dashboard</h2>

      <Tabs active={active} setActive={setActive} />

      {active === "WEBHOOK" && <WebhookForm submit={submit} />}
      {active === "EMAIL" && <EmailForm submit={submit} />}
      {active === "PDF" && <PdfForm submit={submit} />}
    </div>
  );
}
