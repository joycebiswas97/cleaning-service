import { useState } from "react";

function Contact() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const services = [
        "Home Cleaning",
        "Office Cleaning",
        "Deep Cleaning",
        "Move-In / Move-Out Cleaning",
        "Post-Construction Cleaning",
        "Window Cleaning",
    ];

    const contactInfo = [
        { icon: "📍", title: "Our Office", detail: "Kolkata, West Bengal" },
        { icon: "📞", title: "Phone", detail: "+91 7602314234" },
        { icon: "✉️", title: "Email", detail: "hello@sparkleclean.com" },
        { icon: "🕐", title: "Working Hours", detail: "Mon – Sat: 8:00 AM – 7:00 PM" },
    ];

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required.";
        if (!form.email.trim()) e.email = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
        if (!form.message.trim()) e.message = "Message is required.";
        return e;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setSubmitted(true);
    };

    const inputStyle = (field) => ({
        width: "100%",
        padding: "14px 16px",
        borderRadius: "12px",
        border: errors[field] ? "2px solid #ef4444" : "2px solid #e2e8f0",
        fontSize: "0.95rem",
        outline: "none",
        fontFamily: "'Segoe UI', sans-serif",
        color: "#1e293b",
        background: "#f8faff",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
    });

    const labelStyle = {
        display: "block",
        fontWeight: "600",
        fontSize: "0.9rem",
        color: "#1e293b",
        marginBottom: "6px",
    };

    return (
        <section style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1e293b" }}>

            {/* Hero Banner */}
            <div
                style={{
                    background: "linear-gradient(135deg, #3852B4 0%, #5E7AC4 100%)",
                    color: "white",
                    padding: "80px 40px",
                    textAlign: "center",
                }}
            >
                <h1 style={{ fontSize: "2.8rem", fontWeight: "800", marginBottom: "16px" }}>
                    Contact Us
                </h1>
                <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto", opacity: 0.9 }}>
                    Have a question or ready to book? We'd love to hear from you. Get in touch and
                    we'll respond within 24 hours.
                </p>
            </div>

            {/* Contact Info Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "24px",
                    padding: "60px 60px 20px",
                    backgroundColor: "#f8faff",
                }}
            >
                {contactInfo.map((info, i) => (
                    <div
                        key={i}
                        style={{
                            background: "white",
                            borderRadius: "16px",
                            padding: "32px 20px",
                            textAlign: "center",
                            boxShadow: "0 4px 20px rgba(56,82,180,0.08)",
                            border: "1px solid #e2e8f0",
                            transition: "transform 0.2s, box-shadow 0.2s",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-6px)";
                            e.currentTarget.style.boxShadow = "0 12px 30px rgba(56,82,180,0.15)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "0 4px 20px rgba(56,82,180,0.08)";
                        }}
                    >
                        <div style={{ fontSize: "2.2rem", marginBottom: "12px" }}>{info.icon}</div>
                        <h3 style={{ fontWeight: "700", fontSize: "1rem", color: "#3852B4", marginBottom: "8px" }}>
                            {info.title}
                        </h3>
                        <p style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: "1.6" }}>{info.detail}</p>
                    </div>
                ))}
            </div>

            {/* Form + Map Section */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "40px",
                    padding: "50px 60px 80px",
                    backgroundColor: "#f8faff",
                    alignItems: "flex-start",
                }}
            >
                {/* Contact Form */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "300px",
                        background: "white",
                        borderRadius: "20px",
                        padding: "48px 40px",
                        boxShadow: "0 8px 40px rgba(56,82,180,0.1)",
                        border: "1px solid #e2e8f0",
                    }}
                >
                    {submitted ? (
                        <div style={{ textAlign: "center", padding: "40px 0" }}>
                            <div style={{ fontSize: "4rem", marginBottom: "20px" }}>🎉</div>
                            <h2 style={{ fontSize: "1.8rem", fontWeight: "800", color: "#3852B4", marginBottom: "12px" }}>
                                Message Sent!
                            </h2>
                            <p style={{ color: "#64748b", lineHeight: "1.8" }}>
                                Thank you for reaching out. Our team will get back to you within 24 hours.
                            </p>
                            <button
                                onClick={() => { setForm({ name: "", email: "", phone: "", service: "", message: "" }); setSubmitted(false); }}
                                style={{
                                    marginTop: "28px",
                                    background: "#3852B4",
                                    color: "white",
                                    fontWeight: "700",
                                    padding: "12px 32px",
                                    borderRadius: "999px",
                                    border: "none",
                                    fontSize: "0.95rem",
                                    cursor: "pointer",
                                }}
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2 style={{ fontSize: "1.8rem", fontWeight: "800", marginBottom: "8px" }}>
                                Send Us a Message
                            </h2>
                            <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "0.95rem" }}>
                                Fill in the form below and we'll get back to you shortly.
                            </p>
                            <form onSubmit={handleSubmit} noValidate>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                                    <div>
                                        <label style={labelStyle} htmlFor="name">Full Name *</label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Jane Smith"
                                            value={form.name}
                                            onChange={handleChange}
                                            style={inputStyle("name")}
                                        />
                                        {errors.name && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: "4px" }}>{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label style={labelStyle} htmlFor="email">Email Address *</label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="jane@example.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            style={inputStyle("email")}
                                        />
                                        {errors.email && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: "4px" }}>{errors.email}</p>}
                                    </div>
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                                    <div>
                                        <label style={labelStyle} htmlFor="phone">Phone Number</label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+1 (555) 000-0000"
                                            value={form.phone}
                                            onChange={handleChange}
                                            style={inputStyle("phone")}
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle} htmlFor="service">Service Interested In</label>
                                        <select
                                            id="service"
                                            name="service"
                                            value={form.service}
                                            onChange={handleChange}
                                            style={{ ...inputStyle("service"), color: form.service ? "#1e293b" : "#94a3b8" }}
                                        >
                                            <option value="" disabled>Select a service</option>
                                            {services.map((s, i) => (
                                                <option key={i} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div style={{ marginBottom: "28px" }}>
                                    <label style={labelStyle} htmlFor="message">Your Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Tell us about your cleaning needs..."
                                        value={form.message}
                                        onChange={handleChange}
                                        style={{ ...inputStyle("message"), resize: "vertical" }}
                                    />
                                    {errors.message && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: "4px" }}>{errors.message}</p>}
                                </div>

                                <button
                                    type="submit"
                                    style={{
                                        width: "100%",
                                        background: "linear-gradient(135deg, #3852B4 0%, #5E7AC4 100%)",
                                        color: "white",
                                        fontWeight: "700",
                                        padding: "15px",
                                        borderRadius: "12px",
                                        border: "none",
                                        fontSize: "1rem",
                                        cursor: "pointer",
                                        transition: "opacity 0.2s, transform 0.2s",
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
                                >
                                    Send Message ✉️
                                </button>
                            </form>
                        </>
                    )}
                </div>

                {/* Google Map Embed */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "300px",
                        borderRadius: "20px",
                        overflow: "hidden",
                        boxShadow: "0 8px 40px rgba(56,82,180,0.1)",
                        border: "1px solid #e2e8f0",
                        minHeight: "420px",
                    }}
                >
                    <iframe
                        title="SparkleClean Location"
                        src="https://maps.google.com/maps?q=Kolkata,%20West%20Bengal&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: "460px", display: "block" }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>

            {/* FAQ Section */}
            <div style={{ padding: "70px 60px", backgroundColor: "white", textAlign: "center" }}>
                <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "12px" }}>
                    Frequently Asked Questions
                </h2>
                <p style={{ color: "#64748b", maxWidth: "540px", margin: "0 auto 48px" }}>
                    Quick answers to things our customers commonly ask.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px", textAlign: "left" }}>
                    {[
                        { q: "How do I book a cleaning?", a: "You can book directly through this contact form, call us, or email us. We'll confirm within a few hours." },
                        { q: "Are your products safe for kids and pets?", a: "Absolutely! We use 100% eco-friendly, biodegradable products that are safe for your whole family." },
                        { q: "Do I need to be home during cleaning?", a: "Not at all. Many of our clients provide a key or door code. We handle everything securely." },
                        { q: "What if I'm not satisfied?", a: "We offer a 100% satisfaction guarantee. If something isn't right, we'll re-clean it at no extra cost." },
                    ].map((faq, i) => (
                        <div
                            key={i}
                            style={{
                                background: "#f8faff",
                                borderRadius: "16px",
                                padding: "28px 24px",
                                border: "1px solid #e2e8f0",
                                transition: "box-shadow 0.2s",
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 8px 24px rgba(56,82,180,0.12)"}
                            onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}
                        >
                            <h3 style={{ fontWeight: "700", fontSize: "1rem", color: "#3852B4", marginBottom: "10px" }}>
                                {faq.q}
                            </h3>
                            <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: "1.7" }}>{faq.a}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Strip */}
            <div
                style={{
                    background: "linear-gradient(135deg, #3852B4 0%, #5E7AC4 100%)",
                    color: "white",
                    textAlign: "center",
                    padding: "60px 40px",
                }}
            >
                <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "12px" }}>
                    Ready for a Spotless Space?
                </h2>
                <p style={{ opacity: 0.85, marginBottom: "28px", fontSize: "1.05rem" }}>
                    Book your first session today — satisfaction guaranteed.
                </p>
                <button
                    style={{
                        background: "white",
                        color: "#3852B4",
                        fontWeight: "700",
                        padding: "14px 40px",
                        borderRadius: "999px",
                        border: "none",
                        fontSize: "1rem",
                        cursor: "pointer",
                        transition: "transform 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                    Book a Service
                </button>
            </div>
        </section>
    );
}

export default Contact;
