import { useState } from "react";

function InstantBooking() {
    const [form, setForm] = useState({
        serviceInfo: "",
        name: "",
        phone: "",
        address: "",
        notes: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const services = [
        "Home Cleaning",
        "Deep Cleaning",
        "Move-In / Move-Out",
        "Office Cleaning",
        "Spill & Stain Emergency"
    ];

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const inputStyle = {
        width: "100%",
        padding: "14px 16px",
        borderRadius: "12px",
        border: "2px solid #e2e8f0",
        fontSize: "0.95rem",
        outline: "none",
        fontFamily: "'Segoe UI', sans-serif",
        color: "#1e293b",
        background: "#f8faff",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
        marginBottom: "20px",
    };

    const labelStyle = {
        display: "block",
        fontWeight: "600",
        fontSize: "0.9rem",
        color: "#1e293b",
        marginBottom: "8px",
    };

    return (
        <section style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1e293b", backgroundColor: "#f8faff", minHeight: "100vh", paddingBottom: "80px" }}>
            {/* Hero Section */}
            <div
                style={{
                    background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                    color: "white",
                    padding: "80px 40px",
                    textAlign: "center",
                }}
            >
                <div style={{ fontSize: "3.5rem", marginBottom: "16px" }}>⚡</div>
                <h1 style={{ fontSize: "2.8rem", fontWeight: "800", marginBottom: "16px", background: "linear-gradient(to right, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Instant Booking</h1>
                <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto", opacity: 0.9 }}>
                    Skip the scheduling. Get a cleaner at your door within <strong>2 hours</strong>.
                </p>
            </div>

            <div
                style={{
                    maxWidth: "600px",
                    margin: "-40px auto 0",
                    background: "white",
                    borderRadius: "24px",
                    padding: "48px 40px",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                    border: "1px solid #e2e8f0",
                    position: "relative",
                    zIndex: 10,
                }}
            >
                {submitted ? (
                    <div style={{ textAlign: "center", padding: "40px 0" }}>
                        <div style={{ fontSize: "4rem", marginBottom: "20px" }}>🚀</div>
                        <h2 style={{ fontSize: "1.8rem", fontWeight: "800", color: "#3852B4", marginBottom: "16px" }}>
                            Cleaner Dispatched!
                        </h2>
                        <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: "1.6", margin: "0 auto" }}>
                            Hang tight, {form.name || "Customer"}. A professional cleaner is on their way to {form.address || "your location"} right now. Expected arrival: Within 2 Hours.
                        </p>
                        <button
                            onClick={() => {
                                setSubmitted(false);
                                setForm({ serviceInfo: "", name: "", phone: "", address: "", notes: "" });
                            }}
                            style={{
                                background: "#1e293b", color: "white", marginTop: "40px",
                                padding: "14px 32px", borderRadius: "999px", fontWeight: "700", border: "none", cursor: "pointer"
                            }}
                        >
                            Book Another
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ animation: "fadeIn 0.4s ease" }}>
                        <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "24px", color: "#1e293b", textAlign: "center" }}>Urgent Details</h3>
                        
                        <label style={labelStyle}>Select Emergency Service Type</label>
                        <select name="serviceInfo" value={form.serviceInfo} onChange={handleChange} style={inputStyle} required>
                            <option value="" disabled>--- Select a Service ---</option>
                            {services.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                            <div>
                                <label style={labelStyle}>Full Name</label>
                                <input type="text" name="name" value={form.name} onChange={handleChange} style={inputStyle} placeholder="Jane Smith" required />
                            </div>
                            <div>
                                <label style={labelStyle}>Phone Number (For Driver)</label>
                                <input type="tel" name="phone" value={form.phone} onChange={handleChange} style={inputStyle} placeholder="(555) 123-4567" required />
                            </div>
                        </div>

                        <label style={labelStyle}>Exact Service Address</label>
                        <input type="text" name="address" value={form.address} onChange={handleChange} style={inputStyle} placeholder="123 Emergency Ave, Suite 4" required />

                        <label style={labelStyle}>Quick Instructions (e.g. gate code)</label>
                        <textarea name="notes" value={form.notes} onChange={handleChange} style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="Enter any access codes or urgent instructions" />

                        <div style={{ background: "#fef3c7", padding: "16px", borderRadius: "12px", border: "1px dashed #f59e0b", marginBottom: "24px" }}>
                            <p style={{ color: "#d97706", fontSize: "0.9rem", margin: 0, fontWeight: "600" }}>Note: A ₹500 express dispatch fee will be applied to your final bill.</p>
                        </div>

                        <button type="submit" style={{ 
                            width: "100%", padding: "16px", borderRadius: "12px", background: "linear-gradient(to right, #3b82f6, #8b5cf6)", 
                            color: "white", fontSize: "1.1rem", fontWeight: "800", cursor: "pointer", border: "none", marginTop: "10px",
                            boxShadow: "0 4px 14px rgba(59, 130, 246, 0.4)"
                        }}>
                            Request Instant Cleaner ⚡
                        </button>
                    </form>
                )}
            </div>
            
            <style>
                {`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                `}
            </style>
        </section>
    );
}

export default InstantBooking;
