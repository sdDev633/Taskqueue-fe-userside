import { useState } from "react";

export default function PdfForm({ submit }) {
    const [customerName, setCustomerName] = useState("");
    const [items, setItems] = useState([
        { name: "", qty: 1, price: 0 }
    ]);

    const colors = {
        white: "#ffffff",
        lightGrey: "#f8fafc",
        mediumGrey: "#e2e8f0",
        slate: "#334155",
        lightSlate: "#64748b",
        border: "#cbd5e1"
    };

    const styles = {
        container: {
            maxWidth: "600px",
            padding: "24px",
            backgroundColor: colors.white,
            borderRadius: "12px",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
        },
        header: {
            color: colors.slate,
            fontSize: "20px",
            fontWeight: "600",
            marginBottom: "20px",
            paddingBottom: "12px",
            borderBottom: `2px solid ${colors.mediumGrey}`
        },
        label: {
            display: "block",
            color: colors.slate,
            fontSize: "14px",
            fontWeight: "500",
            marginBottom: "6px"
        },
        input: {
            width: "100%",
            padding: "10px 12px",
            backgroundColor: colors.lightGrey,
            border: `1px solid ${colors.border}`,
            borderRadius: "8px",
            fontSize: "14px",
            color: colors.slate,
            marginBottom: "16px",
            boxSizing: "border-box"
        },
        itemCard: {
            backgroundColor: colors.lightGrey,
            border: `1px solid ${colors.border}`,
            borderRadius: "8px",
            padding: "16px",
            marginBottom: "12px",
            position: "relative"
        },
        removeBtn: {
            position: "absolute",
            top: "8px",
            right: "8px",
            backgroundColor: "transparent",
            border: `1px solid ${colors.border}`,
            borderRadius: "6px",
            color: colors.lightSlate,
            width: "24px",
            height: "24px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        },
        actionBtn: {
            padding: "8px 16px",
            backgroundColor: colors.white,
            border: `1px solid ${colors.border}`,
            borderRadius: "6px",
            color: colors.slate,
            fontSize: "14px",
            cursor: "pointer",
            marginRight: "8px"
        },
        previewCard: {
            backgroundColor: colors.lightGrey,
            border: `1px solid ${colors.border}`,
            borderRadius: "8px",
            padding: "16px",
            marginTop: "20px",
            marginBottom: "20px"
        },
        previewRow: {
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: `1px solid ${colors.mediumGrey}`,
            color: colors.slate
        },
        submitBtn: {
            width: "100%",
            padding: "12px",
            backgroundColor: colors.slate,
            border: "none",
            borderRadius: "8px",
            color: colors.white,
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer"
        }
    };

    const addItem = () => {
        setItems([...items, { name: "", qty: 1, price: 0 }]);
    };

    const updateItem = (i, field, value) => {
        const copy = [...items];
        copy[i][field] = value;
        setItems(copy);
    };

    const removeItem = (indexToRemove) => {
        if (items.length > 1) {
            setItems(items.filter((_, index) => index !== indexToRemove));
        }
    };

    const handleSubmit = () => {
        if (!customerName.trim()) {
            alert("Please enter customer name");
            return;
        }

        const hasEmptyItem = items.some(item => !item.name.trim());
        if (hasEmptyItem) {
            alert("Please fill in all service names");
            return;
        }

        submit({
            type: "PDF",
            data: {
                customerName: customerName.trim(),
                items: items.map(item => ({
                    name: item.name.trim(),
                    qty: Number(item.qty) || 1,
                    price: Number(item.price) || 0
                }))
            }
        });
    };

    const calculateTotal = () => {
        return items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>📄 Invoice Generator</div>

            <label style={styles.label}>Customer Name</label>
            <input
                style={styles.input}
                placeholder="Enter customer name"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
            />

            <label style={styles.label}>Services / Items</label>

            {items.map((item, i) => (
                <div key={i} style={styles.itemCard}>
                    {items.length > 1 && (
                        <button style={styles.removeBtn} onClick={() => removeItem(i)}>×</button>
                    )}

                    <input
                        style={{ ...styles.input, marginBottom: "8px" }}
                        placeholder="Service name"
                        value={item.name}
                        onChange={e => updateItem(i, "name", e.target.value)}
                    />

                    <div style={{ display: "flex", gap: "8px" }}>
                        <input
                            type="number"
                            style={{ ...styles.input, marginBottom: 0 }}
                            placeholder="Qty"
                            value={item.qty}
                            onChange={e => updateItem(i, "qty", Number(e.target.value))}
                        />
                        <input
                            type="number"
                            style={{ ...styles.input, marginBottom: 0 }}
                            placeholder="Price"
                            value={item.price}
                            onChange={e => updateItem(i, "price", Number(e.target.value))}
                        />
                    </div>
                </div>
            ))}

            <div style={{ marginBottom: "16px" }}>
                <button style={styles.actionBtn} onClick={addItem}>➕ Add Service</button>
                {items.length > 1 && (
                    <button style={styles.actionBtn} onClick={() => removeItem(items.length - 1)}>🗑️ Remove Last</button>
                )}
            </div>

            {items.some(i => i.name) && (
                <div style={styles.previewCard}>
                    <div style={{ fontWeight: 600, marginBottom: "8px", color: colors.slate }}>Preview</div>
                    <div style={styles.previewRow}>
                        <span>Customer:</span>
                        <span>{customerName || "—"}</span>
                    </div>
                    <div style={styles.previewRow}>
                        <span>Items:</span>
                        <span>{items.filter(i => i.name).length}</span>
                    </div>
                    <div style={styles.previewRow}>
                        <span>Total:</span>
                        <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                </div>
            )}

            <button style={styles.submitBtn} onClick={handleSubmit}>
                Generate Invoice PDF
            </button>
        </div>
    );
}