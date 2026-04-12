import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaStar, FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { MdMiscellaneousServices } from "react-icons/md";
import icon from '../assets/logo.png'

const menu = [
    {
        title: "Home",
        path: "/",
        icon: <FaHome />
    },
    {
        title: "About",
        path: "/about",
        icon: <FcAbout className='text-black' />
    },
    {
        title: "Services",
        path: "/#services",
        icon: <MdMiscellaneousServices />,
        submenu: [
            "Home Cleaning",
            "Office Cleaning",
            "Deep Cleaning",
            "Move-In/Out Cleaning",
            "Window Cleaning",
            "Garden Cleaning",
            "Exterior Cleaning"
        ]
    },
    {
        title: "Testimonials",
        path: "/#testimonials",
        icon: <FaStar />
    },
    {
        title: "Contact",
        path: "/contact",
        icon: <FaPhoneAlt />
    }
]
function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const location = useLocation();

    return (
        <div className="sticky top-0 z-50 flex justify-between items-center h-16 md:h-20 p-4 md:p-10 bg-[#F8FAFC80] backdrop-blur-sm relative">
            <div className="flex items-center gap-2">
                <img src={icon} alt="icon" className="w-12 h-12 md:w-18 md:h-18 rounded mt-0" />
                <h1 className="text-lg md:text-3xl font-bold">Cleanlee</h1>
            </div>

            <div className="flex items-center gap-4 md:gap-10">
                <ul className={`
                    absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-lg md:shadow-none 
                    flex flex-col md:flex-row md:gap-10 items-center p-6 md:p-0 transition-all duration-300 ease-in-out cursor-pointer z-40
                    ${isMobileMenuOpen ? "opacity-100 visible h-auto border-t border-slate-100" : "opacity-0 invisible h-0 overflow-hidden md:overflow-visible md:h-auto md:opacity-100 md:visible"}
                `}>
                    {menu.map((item, index) => (
                        <li key={index} className="icons relative group py-3 md:py-4 w-full md:w-auto border-b border-gray-100 md:border-none text-center md:text-left flex flex-col md:block items-center">
                            <Link to={item.submenu ? "#" : item.path} 
                               onClick={(e) => {
                                   if(item.submenu) {
                                       e.preventDefault();
                                       setIsServicesOpen(!isServicesOpen);
                                   } else {
                                       setIsMobileMenuOpen(false);
                                       if (item.path === "/" && location.pathname === "/" && !location.hash) {
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                       } else if (item.path.startsWith("/#") && location.pathname === "/" && location.hash === item.path.replace("/", "")) {
                                            const elementId = item.path.replace("/#", "");
                                            const element = document.getElementById(elementId);
                                            if (element) {
                                                element.scrollIntoView({ behavior: 'smooth' });
                                            }
                                       }
                                   }
                               }} 
                               className="flex items-center justify-center md:justify-start gap-[8px] w-full h-full text-inherit">
                                <span className="text-xl md:text-base">{item.icon}</span>
                                <span className="block transition-colors group-hover:text-[#3852B4] text-base font-semibold md:font-normal text-slate-800 md:text-inherit">{item.title}</span>
                            </Link>
                            {item.submenu && (
                                <div className="md:absolute static top-full left-1/2 md:-translate-x-1/2 w-full md:w-[180px] md:opacity-0 md:invisible hidden md:block md:group-hover:opacity-100 md:group-hover:visible transition-all duration-300 z-50 pt-2 pointer-events-auto md:pointer-events-none md:group-hover:pointer-events-auto mt-2 md:mt-0">
                                    <ul className="bg-slate-50 md:bg-white shadow-inner md:shadow-xl rounded-xl border border-slate-100 overflow-hidden flex flex-col py-2">
                                        {item.submenu.map((sub, idx) => (
                                            <li key={idx} className="px-4 py-2.5 text-sm text-slate-600 hover:bg-[#F8FAFC] hover:text-[#3852B4] transition-colors font-medium whitespace-nowrap text-center md:text-left md:border-l-2 border-transparent hover:border-[#3852B4]">
                                                <Link to="/#services" className="block w-full h-full">{sub}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {/* Mobile expanding logic for submenu */}
                            {item.submenu && (
                                 <ul className={`${isServicesOpen ? "flex" : "hidden"} md:hidden bg-slate-50 rounded-xl overflow-hidden flex-col py-2 w-full mt-3 transition-all`}>
                                    {item.submenu.map((sub, idx) => (
                                        <li key={idx}>
                                            <Link to="/#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-[#e2e8f0] hover:text-[#3852B4] transition-colors font-medium text-center">
                                                {sub}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2 md:gap-3">
                    <a href="#"><div className='bg-[#3852B4] hover:bg-[#203c9e] text-white px-4 py-2 md:px-5 md:py-2.5 rounded-full text-sm md:text-base font-medium cursor-pointer hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300'>Get the app</div></a>
                    <div className="md:hidden flex items-center pr-2">
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-2xl text-[#3852B4] focus:outline-none transition-transform duration-300 ml-1"
                        >
                            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Navbar