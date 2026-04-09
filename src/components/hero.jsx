import heroImage from '../assets/hero.jpg'
import './hero.css' 

function Hero() {
    return (
        <div className="hero-container">
            <img src={heroImage} alt="hero" className="hero-image" />
            <div className="hero-overlay bg-black/50 w-full h-full">
                <div className="hero-text">
                    <h1>Professional Cleaning Services You Can Trust</h1>
                    <p className='hero-para'>Experience the difference of a spotless home or office. Our expert team delivers exceptional cleaning services tailored to your needs.</p>
                    <div className="flex gap-6 mt-5">
                        <button className="bg-[#3852B4] text-white px-4 py-2 rounded-full text-sm md:text-base cursor-pointer">Book a Service</button>
                        <button className="bg-[#3852B4] text-white px-4 py-2 rounded-full text-sm md:text-base cursor-pointer">All Services</button>

                    </div>
                    <div className="flex gap-6 mt-5">
                        <div className="flex flex-col items-center">
                            <h2 className='text-md md:text-4xl font-bold'>10+</h2>
                            <p className='para text-xs md:text-sm'>Years of Experience</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <h2 className='text-md md:text-4xl font-bold'>500+</h2>
                            <p className='para text-xs md:text-sm'>Happy Clients</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <h2 className='text-md md:text-4xl font-bold'>100%</h2>
                            <p className='para text-xs md:text-sm'>Satisfaction</p>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default Hero
