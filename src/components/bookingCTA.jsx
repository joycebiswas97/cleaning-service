import { FaCalendarCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

function BookingCTA() {
    return (
        <section className="bg-gradient-to-r from-[#3852B4] to-[#5E7AC4] py-16 px-[5%] relative overflow-hidden">
            <div className="max-w-[1000px] mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-white text-center md:text-left flex-1">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-3 leading-tight">Ready for a Spotless Space?</h2>
                    <p className="text-blue-100 text-lg max-w-[500px] mx-auto md:mx-0">
                        Book your professional cleaning session today and experience the SparkleClean difference right at your doorstep.
                    </p>
                </div>
                
                <div className="flex-shrink-0 w-full md:w-auto flex justify-center">
                    <Link to="/booking">
                    <button className="bg-white text-[#3852B4] hover:bg-slate-50 font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 text-lg cursor-pointer group">
                        <FaCalendarCheck className="text-xl group-hover:scale-110 transition-transform" />
                        Book a Service Now
                    </button>
                    </Link>
                </div>
            </div>
            
            {/* Decorative background overlay elements for premium aesthetic */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
        </section>
    );
}

export default BookingCTA;
