import user1 from '../assets/user1.jpg';
import user2 from '../assets/user2.jpg';
import user3 from '../assets/user3.jpg';

function About() {
    const values = [
        {
            icon: "🏆",
            title: "10+ Years Experience",
            desc: "A decade of delivering spotless results for homes and offices across the city.",
        },
        {
            icon: "✅",
            title: "Certified Professionals",
            desc: "Our team is fully trained, background-checked, and insured for your peace of mind.",
        },
        {
            icon: "🌿",
            title: "Eco-Friendly Products",
            desc: "We use safe, biodegradable cleaning solutions that protect your family and the planet.",
        },
        {
            icon: "⏰",
            title: "Always On Time",
            desc: "We respect your schedule — punctuality and reliability are at the core of our service.",
        },
    ];

    const team = [
        { name: "Sarah Mitchell", role: "Founder & CEO", image: user1 },
        { name: "James Carter", role: "Head of Operations", image: user2 },
        { name: "Priya Sharma", role: "Lead Cleaning Specialist", image: user3 },
    ];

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
                    About Cleanlee
                </h1>
                <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto", opacity: 0.9 }}>
                    We're more than a cleaning company — we're your partners in creating clean,
                    healthy, and happy spaces.
                </p>
            </div>

            {/* Mission Section */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "40px",
                    padding: "70px 60px",
                    backgroundColor: "#f8faff",
                }}
            >
                <div style={{ flex: "1", minWidth: "280px" }}>
                    <span
                        style={{
                            background: "#e8eeff",
                            color: "#3852B4",
                            padding: "6px 16px",
                            borderRadius: "999px",
                            fontSize: "0.85rem",
                            fontWeight: "600",
                        }}
                    >
                        Our Mission
                    </span>
                    <h2
                        style={{
                            fontSize: "2rem",
                            fontWeight: "800",
                            margin: "16px 0",
                            lineHeight: "1.3",
                        }}
                    >
                        Cleaning Spaces,<br />Changing Lives
                    </h2>
                    <p style={{ color: "#475569", lineHeight: "1.8", fontSize: "1rem" }}>
                        At Cleanlee, our mission is simple: deliver exceptional, reliable cleaning
                        services that make everyday life easier. Founded in 2014, we've grown from a
                        small local team to a trusted name serving hundreds of happy clients.
                    </p>
                    <p
                        style={{
                            color: "#475569",
                            lineHeight: "1.8",
                            fontSize: "1rem",
                            marginTop: "12px",
                        }}
                    >
                        Every corner we clean, every surface we polish — it's done with pride,
                        professionalism, and a genuine care for your well-being.
                    </p>
                </div>

                {/* Stats Card */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "280px",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "20px",
                    }}
                >
                    {[
                        { value: "10+", label: "Years of Experience" },
                        { value: "500+", label: "Happy Clients" },
                        { value: "50+", label: "Team Members" },
                        { value: "100%", label: "Satisfaction Rate" },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            style={{
                                background: "white",
                                borderRadius: "16px",
                                padding: "28px 20px",
                                textAlign: "center",
                                boxShadow: "0 4px 20px rgba(56,82,180,0.1)",
                                border: "1px solid #e2e8f0",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "2rem",
                                    fontWeight: "800",
                                    color: "#3852B4",
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{ fontSize: "0.85rem", color: "#64748b", marginTop: "6px" }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Why Choose Us */}
            <div style={{ padding: "70px 60px", backgroundColor: "white", textAlign: "center" }}>
                <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "12px" }}>
                    Why Choose Cleanlee?
                </h2>
                <p style={{ color: "#64748b", maxWidth: "540px", margin: "0 auto 48px" }}>
                    We go above and beyond to make sure every visit leaves you completely satisfied.
                </p>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "28px",
                    }}
                >
                    {values.map((v, i) => (
                        <div
                            key={i}
                            style={{
                                background: "#f8faff",
                                borderRadius: "16px",
                                padding: "36px 24px",
                                border: "1px solid #e2e8f0",
                                transition: "transform 0.2s, box-shadow 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-6px)";
                                e.currentTarget.style.boxShadow = "0 12px 30px rgba(56,82,180,0.15)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        >
                            <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>{v.icon}</div>
                            <h3
                                style={{
                                    fontWeight: "700",
                                    fontSize: "1.05rem",
                                    marginBottom: "10px",
                                    color: "#1e293b",
                                }}
                            >
                                {v.title}
                            </h3>
                            <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: "1.7" }}>
                                {v.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Meet the Team */}
            <div
                style={{
                    padding: "70px 60px",
                    background: "linear-gradient(135deg, #f0f4ff 0%, #e8eeff 100%)",
                    textAlign: "center",
                }}
            >
                <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "12px" }}>
                    Meet Our Team
                </h2>
                <p style={{ color: "#64748b", maxWidth: "480px", margin: "0 auto 48px" }}>
                    The passionate people behind every spotless clean.
                </p>
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "28px",
                    }}
                >
                    {team.map((member, i) => (
                        <div
                            key={i}
                            style={{
                                background: "white",
                                borderRadius: "20px",
                                padding: "40px 32px",
                                minWidth: "200px",
                                boxShadow: "0 4px 20px rgba(56,82,180,0.1)",
                                border: "1px solid #e2e8f0",
                            }}
                        >
                            <div style={{ marginBottom: "20px", display: "flex", justifyContent: "center" }}>
                                <img 
                                    src={member.image} 
                                    alt={member.name} 
                                    style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", border: "3px solid #e8eeff", boxShadow: "0 4px 10px rgba(56,82,180,0.15)" }} 
                                />
                            </div>
                            <h3 style={{ fontWeight: "700", fontSize: "1.05rem", color: "#1e293b" }}>
                                {member.name}
                            </h3>
                            <p
                                style={{
                                    color: "#3852B4",
                                    fontSize: "0.85rem",
                                    marginTop: "6px",
                                    fontWeight: "600",
                                }}
                            >
                                {member.role}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div
                style={{
                    background: "#3852B4",
                    color: "white",
                    textAlign: "center",
                    padding: "60px 40px",
                }}
            >
                <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "12px" }}>
                    Ready for a Cleaner Space?
                </h2>
                <p style={{ opacity: 0.85, marginBottom: "28px", fontSize: "1.05rem" }}>
                    Book your first cleaning session today and experience the Cleanlee difference.
                </p>
                <button
                    style={{
                        background: "white",
                        color: "#3852B4",
                        fontWeight: "700",
                        padding: "14px 36px",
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

export default About;
