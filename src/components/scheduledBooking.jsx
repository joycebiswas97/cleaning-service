import { useState } from "react";

function Booking() {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        serviceInfo: "",
        date: "",
        time: "",
        bedrooms: "1",
        bathrooms: "1",
        approxSize: "",
        extras: [],
        name: "",
        email: "",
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
        "Post-Construction",
    ];

    const extrasOptions = [
        { id: "windows", label: "Interior Windows", icon: "🪟", price: "₹1,500" },
        { id: "fridge", label: "Inside Fridge", icon: "🧊", price: "₹2,000" },
        { id: "oven", label: "Inside Oven", icon: "🍳", price: "₹2,000" },
        { id: "cabinets", label: "Inside Cabinets", icon: "🚪", price: "₹2,500" },
    ];

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleExtraToggle = (id) => {
        if (form.extras.includes(id)) {
            setForm({ ...form, extras: form.extras.filter((ext) => ext !== id) });
        } else {
            setForm({ ...form, extras: [...form.extras, id] });
        }
    };

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => prev - 1);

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

    const btnBase = {
        padding: "14px 32px",
        borderRadius: "999px",
        fontWeight: "700",
        fontSize: "0.95rem",
        cursor: "pointer",
        transition: "all 0.2s ease",
        border: "none",
    };

    return (
        <section style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1e293b", backgroundColor: "#f8faff", minHeight: "100vh", paddingBottom: "80px" }}>
            {/* Hero Section */}
            <div
                style={{
                    background: "linear-gradient(135deg, #3852B4 0%, #5E7AC4 100%)",
                    color: "white",
                    padding: "80px 40px",
                    textAlign: "center",
                }}
            >
                <h1 style={{ fontSize: "2.8rem", fontWeight: "800", marginBottom: "16px" }}>Book a Cleaning</h1>
                <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto", opacity: 0.9 }}>
                    Schedule your cleaning service in just a few simple steps.
                </p>
            </div>

            <div
                style={{
                    maxWidth: "800px",
                    margin: "-40px auto 0",
                    background: "white",
                    borderRadius: "24px",
                    padding: "48px 40px",
                    boxShadow: "0 12px 40px rgba(56,82,180,0.12)",
                    border: "1px solid #e2e8f0",
                    position: "relative",
                    zIndex: 10,
                }}
            >
                {submitted ? (
                    <div style={{ textAlign: "center", padding: "60px 0" }}>
                        <div style={{ fontSize: "5rem", marginBottom: "24px" }}>✨</div>
                        <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#3852B4", marginBottom: "16px" }}>
                            Booking Confirmed!
                        </h2>
                        <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: "1.6", maxWidth: "400px", margin: "0 auto" }}>
                            Thank you, {form.name || "Customer"}. Your cleaning appointment has been successfully requested for {form.date}. We will send you an email confirmation shortly.
                        </p>
                        <button
                            onClick={() => {
                                setSubmitted(false);
                                setStep(1);
                                setForm({ serviceInfo: "", date: "", time: "", bedrooms: "1", bathrooms: "1", approxSize: "", extras: [], name: "", email: "", phone: "", address: "", notes: "" });
                            }}
                            style={{ ...btnBase, background: "#3852B4", color: "white", marginTop: "40px" }}
                        >
                            Book Another Service
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Progress Indicator */}
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "40px", position: "relative" }}>
                            <div style={{ position: "absolute", top: "50%", left: "0", right: "0", height: "4px", background: "#e2e8f0", zIndex: 0, transform: "translateY(-50%)", borderRadius: "2px" }} />
                            <div style={{ position: "absolute", top: "50%", left: "0", width: `${(step - 1) * 100}%`, height: "4px", background: "#3852B4", zIndex: 0, transform: "translateY(-50%)", transition: "width 0.3s ease", borderRadius: "2px" }} />
                            
                            {[1, 2].map((num) => (
                                <div key={num} style={{ 
                                    width: "40px", height: "40px", borderRadius: "50%", 
                                    background: step >= num ? "#3852B4" : "white", 
                                    border: step >= num ? "none" : "4px solid #e2e8f0",
                                    color: step >= num ? "white" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", 
                                    fontWeight: "bold", zIndex: 1, transition: "all 0.3s ease" 
                                }}>
                                    {step > num ? "✓" : num}
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit}>
                            {/* Step 1: Service Options & Schedule */}
                            {step === 1 && (
                                <div style={{ animation: "fadeIn 0.4s ease" }}>
                                    <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "24px", color: "#3852B4" }}>1. Service Options & Schedule</h3>
                                    
                                    <label style={labelStyle}>Select Service Type</label>
                                    <select name="serviceInfo" value={form.serviceInfo} onChange={handleChange} style={inputStyle} required>
                                        <option value="" disabled>--- Select a Service ---</option>
                                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>

                                    {["Home Cleaning", "Deep Cleaning", "Move-In / Move-Out", ""].includes(form.serviceInfo) ? (
                                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", opacity: form.serviceInfo ? 1 : 0.5, pointerEvents: form.serviceInfo ? "auto" : "none" }}>
                                            <div>
                                                <label style={labelStyle}>Bedrooms</label>
                                                <select name="bedrooms" value={form.bedrooms} onChange={handleChange} style={inputStyle}>
                                                    {[1, 2, 3, 4, 5, "6+"].map(n => <option key={n} value={n}>{n} Bedroom{n !== 1 ? 's' : ''}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label style={labelStyle}>Bathrooms</label>
                                                <select name="bathrooms" value={form.bathrooms} onChange={handleChange} style={inputStyle}>
                                                    {[1, 1.5, 2, 2.5, 3, 3.5, 4, "4+"].map(n => <option key={n} value={n}>{n} Bathroom{n !== 1 ? 's' : ''}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    ) : (
                                        <div style={{ paddingBottom: "10px" }}>
                                            <label style={labelStyle}>Approximate Size (sq ft)</label>
                                            <select name="approxSize" value={form.approxSize} onChange={handleChange} style={inputStyle}>
                                                <option value="">-- Select Size --</option>
                                                <option value="Under 1000 sq ft">Under 1,000 sq ft</option>
                                                <option value="1000 - 2000 sq ft">1,000 - 2,000 sq ft</option>
                                                <option value="2000 - 5000 sq ft">2,000 - 5,000 sq ft</option>
                                                <option value="5000+ sq ft">5,000+ sq ft</option>
                                            </select>
                                        </div>
                                    )}

                                    <label style={labelStyle}>Add Extras</label>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "16px", marginBottom: "32px" }}>
                                        {extrasOptions.map((ext) => {
                                            const isSelected = form.extras.includes(ext.id);
                                            return (
                                                <div 
                                                    key={ext.id}
                                                    onClick={() => handleExtraToggle(ext.id)}
                                                    style={{
                                                        padding: "16px", borderRadius: "16px", border: isSelected ? "2px solid #3852B4" : "2px solid #e2e8f0",
                                                        background: isSelected ? "#f0f4ff" : "white", cursor: "pointer", textAlign: "center",
                                                        transition: "all 0.2s ease"
                                                    }}
                                                >
                                                    <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{ext.icon}</div>
                                                    <div style={{ fontWeight: "600", fontSize: "0.85rem", color: isSelected ? "#3852B4" : "#475569" }}>{ext.label}</div>
                                                    <div style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "4px" }}>+{ext.price}</div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <h4 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "16px", paddingBottom: "8px", borderBottom: "1px solid #e2e8f0", color: "#3852B4" }}>Pick a Date & Time</h4>
                                    
                                    <label style={labelStyle}>Preferred Date</label>
                                    <input type="date" name="date" value={form.date} onChange={handleChange} style={inputStyle} required />

                                    <label style={labelStyle}>Preferred Time Arrival Window</label>
                                    <select name="time" value={form.time} onChange={handleChange} style={inputStyle} required>
                                        <option value="" disabled>--- Select a Window ---</option>
                                        <option value="8:00 AM - 10:00 AM">8:00 AM - 10:00 AM</option>
                                        <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                                        <option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</option>
                                        <option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</option>
                                    </select>
                                </div>
                            )}

                            {/* Step 2: Personal Details */}
                            {step === 2 && (
                                <div style={{ animation: "fadeIn 0.4s ease" }}>
                                    <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "24px", color: "#3852B4" }}>2. Your Details</h3>
                                    
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                                        <div>
                                            <label style={labelStyle}>Full Name</label>
                                            <input type="text" name="name" value={form.name} onChange={handleChange} style={inputStyle} placeholder="John Doe" required />
                                        </div>
                                        <div>
                                            <label style={labelStyle}>Email Address</label>
                                            <input type="email" name="email" value={form.email} onChange={handleChange} style={inputStyle} placeholder="john@example.com" required />
                                        </div>
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "20px" }}>
                                        <div>
                                            <label style={labelStyle}>Phone</label>
                                            <input type="tel" name="phone" value={form.phone} onChange={handleChange} style={inputStyle} placeholder="+1 234 567 890" required />
                                        </div>
                                        <div>
                                            <label style={labelStyle}>Service Address</label>
                                            <input type="text" name="address" value={form.address} onChange={handleChange} style={inputStyle} placeholder="123 Sparkle Ave, Suite 4" required />
                                        </div>
                                    </div>

                                    <label style={labelStyle}>Special Instructions (Optional)</label>
                                    <textarea name="notes" value={form.notes} onChange={handleChange} style={{ ...inputStyle, resize: "vertical", minHeight: "100px" }} placeholder="Any gate codes, pets we should know about, or specific areas to focus on?" />
                                </div>
                            )}

                            {/* Navigation Buttons */}
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "32px", borderTop: "1px solid #e2e8f0", paddingTop: "32px" }}>
                                {step > 1 ? (
                                    <button type="button" onClick={prevStep} style={{ ...btnBase, background: "white", color: "#64748b", border: "1px solid #e2e8f0" }}>
                                        Back
                                    </button>
                                ) : <div />}
                                
                                {step < 2 ? (
                                    <button 
                                        type="button" 
                                        onClick={nextStep} 
                                        style={{ ...btnBase, background: "#3852B4", color: "white" }}
                                        disabled={step === 1 && (!form.serviceInfo || !form.date || !form.time)}
                                    >
                                        Continue
                                    </button>
                                ) : (
                                    <button type="submit" style={{ ...btnBase, background: "linear-gradient(135deg, #3852B4 0%, #5E7AC4 100%)", color: "white", boxShadow: "0 4px 14px rgba(56,82,180,0.3)" }}>
                                        Confirm Booking
                                    </button>
                                )}
                            </div>
                        </form>
                    </>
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

export default Booking;
