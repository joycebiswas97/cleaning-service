import { FaStar } from "react-icons/fa";
import user1 from '../assets/user1.jpg'
import user2 from '../assets/user2.jpg'
import user3 from '../assets/user3.jpg'

function Testimonials() {
    const reviews = [
        {
            name: "Sarah Jenkins",
            role: "Homeowner",
            image: user1,
            initials: "SJ",
            color: "bg-blue-100 text-blue-600",
            review: "I've tried several cleaning services, but Cleanlee is by far the best. They are punctual, incredibly thorough, and always leave my home smelling amazing!"
        },
        {
            name: "Michael Chen",
            role: "Office Manager",
            image: user2,
            initials: "MC",
            color: "bg-emerald-100 text-emerald-600",
            review: "We use them for our startup office. It's so refreshing to walk into a spotless workspace every Monday. Very reliable and professional team."
        },
        {
            name: "Emily Rodriguez",
            role: "Busy Mom",
            image: user3,
            initials: "ER",
            color: "bg-purple-100 text-purple-600",
            review: "The scheduled shine service has been a lifesaver. With two toddlers, keeping the house clean was impossible. Now, I have my weekends back!"
        }
    ];

    return (
        <section id="testimonials" className="py-[60px] md:py-[100px] px-[5%] bg-slate-50 font-sans">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-slate-900 mb-4">What Our Clients Say</h2>
                    <p className="text-lg text-slate-500 max-w-[600px] mx-auto">Don't just take our word for it. Read why hundreds of clients trust us with their homes across the city.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-400 text-lg" />
                                ))}
                            </div>
                            <p className="text-slate-600 italic mb-8 leading-relaxed">"{testimonial.review}"</p>
                            <div className="flex items-center gap-4">
                                {testimonial.image ? (
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                                ) : (
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${testimonial.color}`}>
                                        {testimonial.initials}
                                    </div>
                                )}
                                <div>
                                    <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
                                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
