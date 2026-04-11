import { FaWhatsapp } from 'react-icons/fa';

function WhatsAppButton() {
    return (
        <a 
            href="https://wa.me/1234567890" // Replace with actual business WhatsApp number
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 lg:bottom-8 lg:right-8 z-[100] bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-2xl hover:-translate-y-2 transition-all duration-300 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-green-300 group"
            aria-label="Chat with us on WhatsApp"
        >
            {/* Optional tooltip on hover */}
            <span className="absolute right-16 bg-gray-900 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
                Need Help? Chat with us
            </span>
            <FaWhatsapp className="text-3xl md:text-4xl" />
        </a>
    );
}

export default WhatsAppButton;
