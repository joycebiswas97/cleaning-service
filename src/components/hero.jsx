import heroImage from '../assets/hero.jpg';
import { Link } from 'react-router-dom';
function Hero() {
    return (
        <div id="home" className="relative text-left text-white w-full min-h-[500px] md:h-[800px] flex items-center justify-start overflow-hidden">
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0">
                <img src={heroImage} alt="hero" className="w-full h-full object-cover" />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 w-full px-[5%] md:px-[10%] py-[40px] md:py-[60px] md:-mt-40 md:-ml-20">
                <div className="bg-black/60 p-6 md:p-10 rounded-[10px] w-full md:max-w-[70%] lg:max-w-[75%]">
                    <h1 className="text-2xl md:text-5xl font-bold mb-3 md:mb-5 leading-tight">Professional Cleaning Services You Can Trust</h1>
                    <p className="text-sm md:text-lg mb-4 text-slate-200">Experience the difference of a spotless home or office. Our expert team delivers exceptional cleaning services tailored to your needs.</p>
                    <p className="text-sm md:text-lg mb-6 text-slate-200">Life is unpredictable, but your home's cleanliness shouldn't be. Choose <span className="font-bold text-white">Instant Clean</span> for a pro at your door within hours, or <span className="font-bold text-white">Scheduled Shine</span> to pick a time that fits perfectly into your week. Professional care, on your clock.</p>
                    
                    <div className="flex flex-wrap gap-4 md:gap-6 mb-8">
                        <Link to="/instant">
                            <button className="bg-[#3852B4] hover:bg-blue-600 transition-colors text-white px-5 py-2.5 rounded-full shadow-lg text-sm md:text-base cursor-pointer">Express Service</button>
                        </Link>
                        <Link to="/scheduled">
                            <button className="bg-[#3852B4] hover:bg-blue-600 transition-colors text-white px-5 py-2.5 rounded-full shadow-lg text-sm md:text-base cursor-pointer">Scheduled Service</button>
                        </Link>
                        <Link to="/quote">
                            <button className="bg-[#3852B4] hover:bg-blue-600 transition-colors text-white px-5 py-2.5 rounded-full shadow-lg text-sm md:text-base cursor-pointer">Get a Quote</button>
                        </Link>
                    </div>

                    <div className="flex flex-wrap gap-6 md:gap-12">
                        <div className="flex flex-col items-center">
                            <h2 className="text-2xl md:text-4xl font-bold text-sky-400">10+</h2>
                            <p className="text-xs md:text-sm text-slate-200 mt-1">Years of Experience</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <h2 className="text-2xl md:text-4xl font-bold text-sky-400">500+</h2>
                            <p className="text-xs md:text-sm text-slate-200 mt-1">Happy Clients</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <h2 className="text-2xl md:text-4xl font-bold text-sky-400">100%</h2>
                            <p className="text-xs md:text-sm text-slate-200 mt-1">Satisfaction</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
