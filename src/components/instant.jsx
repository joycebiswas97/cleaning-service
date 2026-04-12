import { Link } from "react-router-dom";

function InstantPromo() {
    return (
        <section style={{
            padding: "80px 40px",
            background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
            color: "white",
            textAlign: "center",
            position: "relative",
            overflow: "hidden"
        }}>
            {/* Background floating elements */}
            <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "200px", height: "200px", background: "rgba(56, 82, 180, 0.4)", borderRadius: "50%", filter: "blur(60px)" }} />
            <div style={{ position: "absolute", bottom: "-50px", right: "-50px", width: "250px", height: "250px", background: "rgba(239, 68, 68, 0.3)", borderRadius: "50%", filter: "blur(80px)" }} />

            <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto" }}>
                <div style={{ fontSize: "3.5rem", marginBottom: "16px" }}>⚡</div>
                <h2 style={{ fontSize: "2.8rem", fontWeight: "800", marginBottom: "20px", background: "linear-gradient(to right, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Need a Cleaner Right Now?
                </h2>
                <p style={{ fontSize: "1.2rem", color: "#94a3b8", marginBottom: "40px", lineHeight: "1.6" }}>
                    Don't let unexpected messes ruin your day. With our <strong>Instant Booking</strong>, a certified professional will be at your door within <strong>2 hours</strong>.
                </p>
                <Link to="/instant-booking" style={{ textDecoration: "none" }}>
                    <button style={{
                        background: "white",
                        color: "#0f172a",
                        padding: "16px 40px",
                        fontSize: "1.1rem",
                        fontWeight: "800",
                        borderRadius: "999px",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                        transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                        e.currentTarget.style.boxShadow = "0 15px 40px rgba(255,255,255,0.2)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
                    }}
                    >
                        Book Instantly 🚀
                    </button>
                </Link>
            </div>
        </section>
    );
}

export default InstantPromo;
