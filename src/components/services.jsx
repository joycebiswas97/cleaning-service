import homeClean from '../assets/homeClean.jpg'
import officeClean from '../assets/commercial.jpg'
import deepClean from '../assets/deepClean.jpg'
import moveInClean from '../assets/moveIn.jpg'

function Services() {
    return(
        <section id="services" className="py-[50px] px-[5%] mx-0 md:mx-[10%] bg-slate-50 text-slate-700 font-sans md:py-[80px] md:px-[10%]">
            <div className="text-center max-w-[600px] mx-auto mb-[50px]">
                <h2 className="text-[2rem] md:text-[2.5rem] text-slate-900 mb-4 font-bold">Our Services</h2>
                <p className="text-lg text-slate-500 leading-[1.6]">We offer a comprehensive range of cleaning services to meet all your needs</p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[30px] max-w-[1200px] mx-auto">
                <div className="bg-white rounded-[16px] overflow-hidden shadow-md transition-all duration-300 ease-in-out border border-slate-100 hover:-translate-y-2 hover:shadow-xl group">
                    <div className="w-full h-[200px] md:h-[220px] overflow-hidden">
                        <img src={homeClean} alt="Residential Cleaning" className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl text-slate-800 mb-3 font-semibold">Residential Cleaning</h3>
                        <p className="text-base text-slate-500 leading-relaxed">Complete home cleaning services including bedrooms, bathrooms, kitchens, and living areas.</p>
                    </div>
                </div>
                <div className="bg-white rounded-[16px] overflow-hidden shadow-md transition-all duration-300 ease-in-out border border-slate-100 hover:-translate-y-2 hover:shadow-xl group">
                    <div className="w-full h-[200px] md:h-[220px] overflow-hidden">
                        <img src={officeClean} alt="Commercial Cleaning" className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl text-slate-800 mb-3 font-semibold">Commercial Cleaning</h3>
                        <p className="text-base text-slate-500 leading-relaxed">Professional office and commercial space cleaning to maintain a pristine work environment.</p>
                    </div>
                </div>
                <div className="bg-white rounded-[16px] overflow-hidden shadow-md transition-all duration-300 ease-in-out border border-slate-100 hover:-translate-y-2 hover:shadow-xl group">
                    <div className="w-full h-[200px] md:h-[220px] overflow-hidden">
                        <img src={deepClean} alt="Deep Cleaning" className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl text-slate-800 mb-3 font-semibold">Deep Cleaning</h3>
                        <p className="text-base text-slate-500 leading-relaxed">Thorough top-to-bottom cleaning for those spaces that need extra attention.</p>
                    </div>
                </div>
                <div className="bg-white rounded-[16px] overflow-hidden shadow-md transition-all duration-300 ease-in-out border border-slate-100 hover:-translate-y-2 hover:shadow-xl group">
                    <div className="w-full h-[200px] md:h-[220px] overflow-hidden">
                        <img src={moveInClean} alt="Move In/Out Cleaning" className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl text-slate-800 mb-3 font-semibold">Move In/Out Cleaning</h3>
                        <p className="text-base text-slate-500 leading-relaxed">Comprehensive cleaning services perfect for moving into or out of a property.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Services;