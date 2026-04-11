import { FaShieldAlt, FaLeaf, FaAward, FaRegClock } from "react-icons/fa";

function WhyChooseUs() {
    const reasons = [
        {
            icon: <FaShieldAlt size={32} className="text-sky-400" />,
            title: "Trusted Professionals",
            description: "Every cleaner undergoes rigorous background checks and comprehensive training before they ever step into your home."
        },
        {
            icon: <FaLeaf size={32} className="text-emerald-400" />,
            title: "Eco-Friendly Products",
            description: "We use high-quality, sustainable cleaning solutions that are tough on dirt but safe for your family and pets."
        },
        {
            icon: <FaAward size={32} className="text-yellow-400" />,
            title: "100% Guarantee",
            description: "Not completely satisfied? Let us know within 24 hours, and we will return to re-clean the area absolutely free."
        },
        {
            icon: <FaRegClock size={32} className="text-purple-400" />,
            title: "Flexible Scheduling",
            description: "Life happens. We offer easy rescheduling and consistent times that fit perfectly into your busy lifestyle."
        }
    ];

    return (
        <section className="py-[60px] md:py-[100px] px-[5%] bg-slate-900 text-white font-sans">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-white mb-4">Why Choose Cleanlee?</h2>
                    <p className="text-lg text-slate-400 max-w-[600px] mx-auto">We don't just clean homes, we deliver peace of mind. Here is what sets our service apart from the rest.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {reasons.map((reason, index) => (
                        <div key={index} className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-sky-400/50 transition-colors duration-300">
                            <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center mb-6 shadow-lg border border-slate-700/50">
                                {reason.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
                            <p className="text-slate-400 leading-relaxed">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default WhyChooseUs;
