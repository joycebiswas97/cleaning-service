import { FaCalendarCheck, FaSmileBeam,FaArrowRight } from "react-icons/fa";
import { MdCleaningServices } from "react-icons/md";

function HowItWorks() {
    const steps = [
        {
            icon: <FaCalendarCheck size={40} className="text-[#3852B4]" />,
            title: "1. Book Online",
            description: "Choose your preferred date, time, and cleaning package through our easy online booking system."
        },
        {
            icon: <MdCleaningServices size={40} className="text-[#3852B4]" />,
            title: "2. We Clean",
            description: "Our highly trained and background-checked professionals will arrive fully equipped to make your space shine."
        },
        {
            icon: <FaSmileBeam size={40} className="text-[#3852B4]" />,
            title: "3. You Relax",
            description: "Sit back and enjoy your pristine, refreshed environment with our 100% satisfaction guarantee."
        }
    ];

    return (
        <section className="py-[60px] md:py-[100px] px-[5%] bg-white font-sans">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-slate-900 mb-4">How It Works</h2>
                    <p className="text-lg text-slate-500 max-w-[600px] mx-auto">Getting a spotless home is easier than ever. Follow these three simple steps to a cleaner, happier space.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 relative md:ml-10">
                    {/* Decorative line connecting steps on web */}
                    <div className="hidden md:block absolute top-[50px] left-[15%] right-[15%] h-[2px] bg-slate-100 -z-10"></div>
                    
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col md:flex-row items-center text-center ">
                            <div className="flex flex-col items-center group">
                                
                                <div className="w-[100px] h-[100px] rounded-full bg-blue-50 flex justify-center items-center mb-6 shadow-sm">
                                    {step.icon}
                                    
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                                <p className="text-slate-500 leading-relaxed max-w-[280px]">
                                    {step.description}
                                </p>
                                
                            </div>
                            {index < 2 && (
                                <FaArrowRight size={40} className="text-[#3852B4] md:ml-10 rotate-90 md:rotate-0 mt-5 md:mt-0" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;
