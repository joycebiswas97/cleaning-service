import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

function FAQ() {
    const [openIndex, setOpenIndex] = useState(0); // First item open by default

    const questions = [
        {
            question: "Do I need to be home for the cleaning?",
            answer: "Not at all! Many of our clients provide us with a spare key, a garage code, or a lockbox. We handle everything while you are away so you can return to a spotless home."
        },
        {
            question: "Do you provide your own cleaning supplies?",
            answer: "Yes, our teams arrive fully equipped with premium, eco-friendly cleaning supplies and professional-grade vacuums. If you have specific products you'd prefer us to use, just let us know."
        },
        {
            question: "How do I cancel or reschedule an appointment?",
            answer: "We understand that life can be unpredictable. You can reschedule or cancel your appointment for free up to 24 hours before your scheduled time directly through your online dashboard or by giving us a call."
        },
        {
            question: "Are your cleaners insured and bonded?",
            answer: "Absolutely. Every member of the Cleanlee team is fully insured, bonded, and has passed a comprehensive background check to ensure your complete peace of mind."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-[60px] md:py-[100px] px-[5%] bg-white font-sans">
            <div className="max-w-[800px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                    <p className="text-lg text-slate-500">Got questions? We've got answers. If you need anything else, feel free to contact us.</p>
                </div>

                <div className="space-y-4">
                    {questions.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div 
                                key={index} 
                                className={`border ${isOpen ? 'border-sky-200 bg-sky-50/30' : 'border-slate-200'} rounded-2xl overflow-hidden transition-all duration-300`}
                            >
                                <button 
                                    className="w-full text-left px-6 py-6 flex justify-between items-center focus:outline-none cursor-pointer"
                                    onClick={() => toggleFAQ(index)}
                                >
                                    <span className="font-bold text-slate-800 md:text-lg pr-8">{faq.question}</span>
                                    <span className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-sky-500' : 'text-slate-400'}`}>
                                        <FaChevronDown />
                                    </span>
                                </button>
                                
                                <div 
                                    className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    <p className="text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default FAQ;
