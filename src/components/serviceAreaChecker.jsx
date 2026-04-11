import { useState } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { IoLocationOutline } from "react-icons/io5";

function ServiceAreaChecker() {
    const [pincode, setPincode] = useState('');
    const [status, setStatus] = useState(null);
    const [loadingLocation, setLoadingLocation] = useState(false);

    const checkService = (e) => {
        if (e) e.preventDefault();
        if (!pincode.trim()) return;
        
        setStatus('checking');
        setTimeout(() => {
            // Simplified logic: Available if it's numeric and matches typical length
            if (/^\d{5,6}$/.test(pincode.trim().replace(/\s/g, ''))) {
                setStatus('available');
            } else {
                setStatus('unavailable');
            }
        }, 800);
    };

    const getLocation = () => {
        setLoadingLocation(true);
        setStatus(null);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Simulate fetching pincode from location
                    setTimeout(() => {
                        setPincode('700001'); // Auto-filled demo pincode
                        setLoadingLocation(false);
                        checkService();
                    }, 500);
                },
                (error) => {
                    setLoadingLocation(false);
                    console.error("Error getting location: ", error);
                    alert("Could not get your location. Please ensure location services are enabled.");
                }
            );
        } else {
            setLoadingLocation(false);
            alert("Geolocation is not supported by your browser.");
        }
    };

    return (
        <div className="w-full px-4 md:px-8 relative z-20 flex justify-center mb-8 md:mb-12">
            <div className="bg-white w-full max-w-5xl p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8">
                <div className="flex-1 text-center lg:text-left w-full">
                    <h3 className="text-xl md:text-2xl font-bold text-[#1e293b] flex items-center justify-center lg:justify-start gap-2 mb-2">
                        <FaMapMarkerAlt className="text-[#3852B4]" /> Check Service Area
                    </h3>
                    <p className="text-slate-500 text-sm md:text-base">Enter your pincode or use your location to see if we offer cleaning services in your neighborhood.</p>
                </div>
                
                <div className="w-full lg:w-auto flex-1 flex flex-col items-center lg:items-end">
                    <form onSubmit={checkService} className="flex flex-col sm:flex-row w-full max-w-lg gap-3 relative">
                        <div className="relative flex-1">
                            <input 
                                type="text" 
                                placeholder="Enter Pincode..." 
                                value={pincode}
                                onChange={(e) => {
                                    setPincode(e.target.value);
                                    if(status) setStatus(null);
                                }}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#3852B4] focus:ring-2 focus:ring-blue-100 pr-12 transition-all bg-gray-50 focus:bg-white"
                            />
                            <button 
                                type="button"
                                onClick={getLocation}
                                title="Use current location"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#3852B4] transition-colors p-1"
                            >
                                <IoLocationOutline className={loadingLocation ? "animate-ping text-[#3852B4]" : ""} size={22} />
                            </button>
                        </div>
                        <button 
                            type="submit" 
                            className="bg-[#3852B4] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shadow-md hover:shadow-lg"
                        >
                            Check Area
                        </button>
                    </form>
                    
                    <div className="mt-3 min-h-[24px] w-full max-w-lg text-center sm:text-left pl-1">
                        {status === 'checking' && <span className="text-blue-500 text-sm font-medium animate-pulse">Checking availability...</span>}
                        {status === 'available' && <span className="text-green-600 text-sm font-medium flex items-center justify-center sm:justify-start gap-1">✨ Great news! We serve your area.</span>}
                        {status === 'unavailable' && <span className="text-red-500 text-sm font-medium">Sorry, we don't serve this area yet.</span>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ServiceAreaChecker;
